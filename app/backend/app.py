"""API REST del sistema de gestión de producción (Aplicación web II).
Documentada con Swagger (flasgger) en /apidocs"""
import os
import secrets
from functools import wraps
from datetime import date
from flask import Flask, jsonify, request
from flask_cors import CORS
from flasgger import Swagger
from werkzeug.security import check_password_hash, generate_password_hash

app = Flask(__name__)
CORS(app)
app.config["SWAGGER"] = {"title": "API Gestión de Producción", "uiversion": 3}
Swagger(app)

# Datos de ejemplo en memoria (en la versión final se reemplazan por PostgreSQL)
def _clave(var):
    """Toma la contraseña de una variable de entorno; si no existe, genera una temporal."""
    valor = os.environ.get(var)
    if not valor:
        valor = secrets.token_urlsafe(8)
        print(f"[DEV] {var} no definida. Contraseña temporal: {valor}")
    return generate_password_hash(valor)


ADMIN, JEFE, INV, OPER = "administrador", "jefe de producción", "encargado de inventario", "operario"

USUARIOS = {
    "admin": {"hash": _clave("ADMIN_PASSWORD"), "rol": ADMIN},
    "jefe": {"hash": _clave("JEFE_PASSWORD"), "rol": JEFE},
    "inventario": {"hash": _clave("INVENTARIO_PASSWORD"), "rol": INV},
    "operario": {"hash": _clave("OPERARIO_PASSWORD"), "rol": OPER},
}
MATERIAS = [
    {"id": 1, "nombre": "Lámina cold rolled cal. 18", "stock": 120, "minimo": 50},
    {"id": 2, "nombre": "Tubo cuadrado 40x40", "stock": 30, "minimo": 40},
    {"id": 3, "nombre": "Electrodo 6013", "stock": 15, "minimo": 20},
]
PRODUCTOS = [
    {"id": 1, "nombre": "Estantería metálica", "descripcion": "Estantería de 5 niveles", "stock": 6},
    {"id": 2, "nombre": "Mesa de trabajo", "descripcion": "Mesa con superficie en lámina", "stock": 2},
]
ORDENES = [
    {"id": 1, "producto": "Estantería metálica", "cantidad": 10, "estado": "pendiente", "fecha": "2025-01-10"},
    {"id": 2, "producto": "Mesa de trabajo", "cantidad": 4, "estado": "en proceso", "fecha": "2025-01-12"},
]
ESTADOS = ["pendiente", "en proceso", "terminada"]
TOKENS = {}


def usuario_actual():
    token = request.headers.get("Authorization", "").replace("Bearer ", "")
    return TOKENS.get(token)


def requiere_login(f):
    from functools import wraps

    @wraps(f)
    def wrapper(*a, **k):
        if not usuario_actual():
            return jsonify({"error": "No autorizado"}), 401
        return f(*a, **k)

    return wrapper


def requiere_rol(*roles):
    """Permite el acceso solo a los roles indicados (401 sin sesión, 403 sin permiso)."""
    def deco(f):
        @wraps(f)
        def wrapper(*a, **k):
            u = usuario_actual()
            if not u:
                return jsonify({"error": "No autorizado"}), 401
            if u["rol"] not in roles:
                return jsonify({"error": "Sin permisos para esta acción"}), 403
            return f(*a, **k)
        return wrapper
    return deco


@app.post("/api/login")
def login():
    """Iniciar sesión
    ---
    tags: [Autenticación]
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          properties:
            usuario: {type: string, example: admin}
            password: {type: string}
    responses:
      200: {description: Token de acceso y rol del usuario}
      401: {description: Credenciales inválidas}
    """
    d = request.get_json() or {}
    u = USUARIOS.get(d.get("usuario"))
    if not u or not check_password_hash(u["hash"], d.get("password", "")):
        return jsonify({"error": "Credenciales inválidas"}), 401
    token = secrets.token_hex(16)
    TOKENS[token] = {"usuario": d["usuario"], "rol": u["rol"]}
    return jsonify({"token": token, "usuario": d["usuario"], "rol": u["rol"]})


@app.get("/api/materias-primas")
@requiere_login
def materias():
    """Listar materias primas con alerta de stock mínimo
    ---
    tags: [Inventario]
    security: [{Bearer: []}]
    responses:
      200: {description: Lista de materias primas}
    """
    return jsonify([{**m, "alerta": m["stock"] < m["minimo"]} for m in MATERIAS])


@app.get("/api/ordenes")
@requiere_login
def listar_ordenes():
    """Listar órdenes de producción
    ---
    tags: [Producción]
    responses:
      200: {description: Lista de órdenes}
    """
    return jsonify(ORDENES)


@app.post("/api/ordenes")
@requiere_rol(ADMIN, JEFE)
def crear_orden():
    """Crear una orden de producción
    ---
    tags: [Producción]
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required: [producto, cantidad]
          properties:
            producto: {type: string, example: Escritorio metálico}
            cantidad: {type: integer, example: 5}
    responses:
      201: {description: Orden creada}
      400: {description: Datos inválidos}
    """
    d = request.get_json() or {}
    if not d.get("producto") or int(d.get("cantidad", 0)) <= 0:
        return jsonify({"error": "Producto y cantidad (>0) son obligatorios"}), 400
    orden = {"id": len(ORDENES) + 1, "producto": d["producto"], "cantidad": int(d["cantidad"]),
             "estado": "pendiente", "fecha": date.today().isoformat()}
    ORDENES.append(orden)
    return jsonify(orden), 201


@app.patch("/api/ordenes/<int:oid>/estado")
@requiere_rol(ADMIN, JEFE, OPER)
def cambiar_estado(oid):
    """Cambiar el estado de una orden
    ---
    tags: [Producción]
    parameters:
      - {in: path, name: oid, type: integer, required: true}
      - in: body
        name: body
        schema:
          type: object
          properties:
            estado: {type: string, enum: [pendiente, en proceso, terminada]}
    responses:
      200: {description: Orden actualizada}
      404: {description: Orden no encontrada}
    """
    estado = (request.get_json() or {}).get("estado")
    orden = next((o for o in ORDENES if o["id"] == oid), None)
    if not orden:
        return jsonify({"error": "Orden no encontrada"}), 404
    if estado not in ESTADOS:
        return jsonify({"error": "Estado inválido"}), 400
    orden["estado"] = estado
    return jsonify(orden)


@app.get("/api/indicadores")
@requiere_login
def indicadores():
    """Indicadores de producción
    ---
    tags: [Reportes]
    responses:
      200: {description: Conteo de órdenes por estado y materias en alerta}
    """
    return jsonify({
        "ordenes": {e: sum(o["estado"] == e for o in ORDENES) for e in ESTADOS},
        "materias_en_alerta": sum(m["stock"] < m["minimo"] for m in MATERIAS),
    })


# ---------------------------- Productos ----------------------------
@app.get("/api/productos")
@requiere_login
def listar_productos():
    """Listar productos
    ---
    tags: [Productos]
    responses:
      200: {description: Lista de productos}
    """
    return jsonify(PRODUCTOS)


@app.post("/api/productos")
@requiere_rol(ADMIN, JEFE)
def crear_producto():
    """Registrar un producto
    ---
    tags: [Productos]
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required: [nombre]
          properties:
            nombre: {type: string}
            descripcion: {type: string}
            stock: {type: integer}
    responses:
      201: {description: Producto creado}
      400: {description: Datos inválidos}
      403: {description: Sin permisos}
    """
    d = request.get_json() or {}
    if not d.get("nombre"):
        return jsonify({"error": "El nombre es obligatorio"}), 400
    nuevo_id = max([p["id"] for p in PRODUCTOS], default=0) + 1
    p = {"id": nuevo_id, "nombre": d["nombre"], "descripcion": d.get("descripcion", ""), "stock": int(d.get("stock", 0))}
    PRODUCTOS.append(p)
    return jsonify(p), 201


@app.put("/api/productos/<int:pid>")
@requiere_rol(ADMIN, JEFE)
def actualizar_producto(pid):
    """Actualizar un producto
    ---
    tags: [Productos]
    parameters:
      - {in: path, name: pid, type: integer, required: true}
    responses:
      200: {description: Producto actualizado}
      404: {description: No encontrado}
    """
    p = next((x for x in PRODUCTOS if x["id"] == pid), None)
    if not p:
        return jsonify({"error": "Producto no encontrado"}), 404
    d = request.get_json() or {}
    p["nombre"] = d.get("nombre", p["nombre"])
    p["descripcion"] = d.get("descripcion", p["descripcion"])
    p["stock"] = int(d.get("stock", p["stock"]))
    return jsonify(p)


@app.delete("/api/productos/<int:pid>")
@requiere_rol(ADMIN)
def eliminar_producto(pid):
    """Eliminar un producto (solo administrador)
    ---
    tags: [Productos]
    parameters:
      - {in: path, name: pid, type: integer, required: true}
    responses:
      204: {description: Eliminado}
      404: {description: No encontrado}
    """
    p = next((x for x in PRODUCTOS if x["id"] == pid), None)
    if not p:
        return jsonify({"error": "Producto no encontrado"}), 404
    PRODUCTOS.remove(p)
    return "", 204


# ------------------------ Materias primas (escritura) ------------------------
@app.post("/api/materias-primas")
@requiere_rol(ADMIN, INV)
def crear_materia():
    """Registrar una materia prima
    ---
    tags: [Inventario]
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required: [nombre]
          properties:
            nombre: {type: string}
            stock: {type: integer}
            minimo: {type: integer}
    responses:
      201: {description: Materia prima creada}
      400: {description: Datos inválidos}
    """
    d = request.get_json() or {}
    if not d.get("nombre"):
        return jsonify({"error": "El nombre es obligatorio"}), 400
    nuevo_id = max([m["id"] for m in MATERIAS], default=0) + 1
    m = {"id": nuevo_id, "nombre": d["nombre"], "stock": int(d.get("stock", 0)), "minimo": int(d.get("minimo", 0))}
    MATERIAS.append(m)
    return jsonify({**m, "alerta": m["stock"] < m["minimo"]}), 201


@app.patch("/api/materias-primas/<int:mid>/stock")
@requiere_rol(ADMIN, INV)
def ajustar_stock(mid):
    """Ajustar existencias (cantidad positiva = entrada, negativa = salida)
    ---
    tags: [Inventario]
    parameters:
      - {in: path, name: mid, type: integer, required: true}
      - in: body
        name: body
        schema:
          type: object
          properties:
            cantidad: {type: integer, example: 10}
    responses:
      200: {description: Existencias actualizadas}
      400: {description: El stock no puede quedar negativo}
      404: {description: No encontrada}
    """
    m = next((x for x in MATERIAS if x["id"] == mid), None)
    if not m:
        return jsonify({"error": "Materia prima no encontrada"}), 404
    try:
        nuevo = m["stock"] + int((request.get_json() or {}).get("cantidad", 0))
    except (TypeError, ValueError):
        return jsonify({"error": "Cantidad inválida"}), 400
    if nuevo < 0:
        return jsonify({"error": "El stock no puede quedar negativo"}), 400
    m["stock"] = nuevo
    return jsonify({**m, "alerta": m["stock"] < m["minimo"]})


# ---------------------------- Usuarios ----------------------------
@app.get("/api/usuarios")
@requiere_rol(ADMIN)
def listar_usuarios():
    """Listar usuarios (solo administrador)
    ---
    tags: [Usuarios]
    responses:
      200: {description: Usuarios y roles (sin contraseñas)}
    """
    return jsonify([{"usuario": k, "rol": v["rol"]} for k, v in USUARIOS.items()])


@app.post("/api/usuarios")
@requiere_rol(ADMIN)
def crear_usuario():
    """Crear usuario (solo administrador)
    ---
    tags: [Usuarios]
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required: [usuario, password, rol]
          properties:
            usuario: {type: string}
            password: {type: string}
            rol: {type: string, enum: [administrador, jefe de producción, encargado de inventario, operario]}
    responses:
      201: {description: Usuario creado}
      400: {description: Datos inválidos o usuario existente}
    """
    d = request.get_json() or {}
    if d.get("rol") not in (ADMIN, JEFE, INV, OPER) or not d.get("usuario") or len(d.get("password", "")) < 8:
        return jsonify({"error": "Usuario, rol válido y contraseña de mínimo 8 caracteres"}), 400
    if d["usuario"] in USUARIOS:
        return jsonify({"error": "El usuario ya existe"}), 400
    USUARIOS[d["usuario"]] = {"hash": generate_password_hash(d["password"]), "rol": d["rol"]}
    return jsonify({"usuario": d["usuario"], "rol": d["rol"]}), 201


# ---------------------------- Reportes ----------------------------
@app.get("/api/reportes/produccion")
@requiere_rol(ADMIN, JEFE)
def reporte_produccion():
    """Reporte de producción (administrador y jefe de producción)
    ---
    tags: [Reportes]
    responses:
      200: {description: Órdenes y materias primas por debajo del mínimo}
      403: {description: Sin permisos}
    """
    return jsonify({
        "generado": date.today().isoformat(),
        "ordenes": ORDENES,
        "materias_en_alerta": [m for m in MATERIAS if m["stock"] < m["minimo"]],
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
