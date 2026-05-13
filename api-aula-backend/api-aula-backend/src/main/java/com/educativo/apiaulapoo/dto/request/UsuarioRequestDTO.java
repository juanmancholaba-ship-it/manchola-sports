package com.educativo.apiaulapoo.dto.request;

/**
 * DTO para recibir datos de Usuario desde el cliente.
 * No incluye el ID porque es generado automáticamente por el servidor.
 */
public class UsuarioRequestDTO {
    private String nombre;
    private String correo;
    private int edad;
    private String rol;
    private String estado;
    private String contrasena;

    // Constructor vacío
    public UsuarioRequestDTO() {
    }

    // Constructor con parámetros
    public UsuarioRequestDTO(String nombre, String correo, int edad, String rol, String estado, String contrasena) {
        this.nombre = nombre;
        this.correo = correo;
        this.edad = edad;
        this.rol = rol;
        this.estado = estado;
        this.contrasena = contrasena;
    }

    // Getters y Setters
    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public int getEdad() {
        return edad;
    }

    public void setEdad(int edad) {
        this.edad = edad;
    }

    public String getRol() {
        return rol;
    }

    public void setRol(String rol) {
        this.rol = rol;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getContrasena() {
        return contrasena;
    }

    public void setContrasena(String contrasena) {
        this.contrasena = contrasena;
    }

    @Override
    public String toString() {
        return "UsuarioRequestDTO{" +
                "nombre='" + nombre + '\'' +
                ", correo='" + correo + '\'' +
                ", edad=" + edad +
                ", rol='" + rol + '\'' +
                ", estado='" + estado + '\'' +
                ", contrasena='" + contrasena + '\'' +
                '}';
    }
}
