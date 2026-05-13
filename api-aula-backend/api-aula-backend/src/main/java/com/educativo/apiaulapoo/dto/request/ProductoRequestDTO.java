package com.educativo.apiaulapoo.dto.request;

/**
 * DTO para recibir datos de Producto desde el cliente.
 * No incluye el ID porque es generado automáticamente por el servidor.
 */
public class ProductoRequestDTO {
    private String nombre;
    private String categoria;
    private double precio;
    private int stock;

    // Constructor vacío
    public ProductoRequestDTO() {
    }

    // Constructor con parámetros
    public ProductoRequestDTO(String nombre, String categoria, double precio, int stock) {
        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = precio;
        this.stock = stock;
    }

    // Getters y Setters
    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }

    public int getStock() {
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    @Override
    public String toString() {
        return "ProductoRequestDTO{" +
                "nombre='" + nombre + '\'' +
                ", categoria='" + categoria + '\'' +
                ", precio=" + precio +
                ", stock=" + stock +
                '}';
    }
}
