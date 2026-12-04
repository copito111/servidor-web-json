package com.example.gestion_academica.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * Entidad JPA que representa un programa de formación técnica o tecnológica.
 */
@Entity
@Table(name = "programas")
public class Programa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre del programa es obligatorio")
    @Size(min = 3, max = 120, message = "El nombre del programa debe tener entre 3 y 120 caracteres")
    @Column(nullable = false, length = 120)
    private String nombre;

    @NotBlank(message = "El código del programa es obligatorio")
    @Size(min = 2, max = 20, message = "El código debe tener entre 2 y 20 caracteres")
    @Column(nullable = false, unique = true, length = 20)
    private String codigo;

    @NotBlank(message = "El nivel de formación es obligatorio")
    @Pattern(regexp = "^(Técnico|Tecnólogo)$", message = "El nivel debe ser Técnico o Tecnólogo")
    @Column(nullable = false, length = 20)
    private String nivel;

    @NotNull(message = "La duración en meses es obligatoria")
    @Min(value = 1, message = "La duración mínima es de 1 mes")
    @Max(value = 120, message = "La duración máxima es de 120 meses")
    @Column(nullable = false)
    private Integer duracion;

    @NotNull(message = "El estado del programa es obligatorio")
    @Column(nullable = false)
    private Boolean estado = true;

    public Programa() {
    }

    public Programa(String nombre, String codigo, String nivel, Integer duracion, Boolean estado) {
        this.nombre = nombre;
        this.codigo = codigo;
        this.nivel = nivel;
        this.duracion = duracion;
        this.estado = estado;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getNivel() {
        return nivel;
    }

    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

    public Integer getDuracion() {
        return duracion;
    }

    public void setDuracion(Integer duracion) {
        this.duracion = duracion;
    }

    public Boolean getEstado() {
        return estado;
    }

    public void setEstado(Boolean estado) {
        this.estado = estado;
    }
}
