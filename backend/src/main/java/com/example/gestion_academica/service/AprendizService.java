package com.example.gestion_academica.service;

import com.example.gestion_academica.model.Aprendiz;
import com.example.gestion_academica.repository.AprendizRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Servicio de negocio para la gestión de aprendices y búsqueda parametrizada.
 */
@Service
@Transactional(readOnly = true)
public class AprendizService {

    private final AprendizRepository aprendizRepository;

    public AprendizService(AprendizRepository aprendizRepository) {
        this.aprendizRepository = aprendizRepository;
    }

    public List<Aprendiz> listarTodos() {
        return aprendizRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    public Aprendiz obtenerPorId(Long id) {
        return aprendizRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el aprendiz con id " + id
                ));
    }

    public List<Aprendiz> buscarPorTexto(String texto) {
        if (texto == null || texto.trim().isEmpty()) {
            throw new BadRequestException(
                    "El parámetro de búsqueda 'texto' es obligatorio y no puede estar vacío"
            );
        }
        return aprendizRepository.buscarPorTexto(texto.trim());
    }

    @Transactional
    public Aprendiz crear(Aprendiz aprendiz) {
        normalizarCampos(aprendiz);
        if (aprendizRepository.existsByDocumento(aprendiz.getDocumento())) {
            throw new BadRequestException(
                    "Documento duplicado: ya existe un aprendiz con el documento " + aprendiz.getDocumento()
            );
        }
        aprendiz.setId(null);
        return aprendizRepository.save(aprendiz);
    }

    @Transactional
    public Aprendiz actualizar(Long id, Aprendiz datosNuevos) {
        Aprendiz existente = obtenerPorId(id);
        normalizarCampos(datosNuevos);

        if (aprendizRepository.existsByDocumentoAndIdNot(datosNuevos.getDocumento(), id)) {
            throw new BadRequestException(
                    "Documento duplicado: ya existe otro aprendiz con el documento " + datosNuevos.getDocumento()
            );
        }

        existente.setDocumento(datosNuevos.getDocumento());
        existente.setNombres(datosNuevos.getNombres());
        existente.setApellidos(datosNuevos.getApellidos());
        existente.setCorreo(datosNuevos.getCorreo());
        existente.setTelefono(datosNuevos.getTelefono());
        existente.setFechaNacimiento(datosNuevos.getFechaNacimiento());
        existente.setCiudad(datosNuevos.getCiudad());
        existente.setEstado(datosNuevos.getEstado());
        return aprendizRepository.save(existente);
    }

    @Transactional
    public Aprendiz actualizarEstado(Long id, String nuevoEstado) {
        Aprendiz existente = obtenerPorId(id);
        if (nuevoEstado == null || (!"Activo".equals(nuevoEstado.trim()) && !"Inactivo".equals(nuevoEstado.trim()))) {
            throw new BadRequestException("El estado del aprendiz debe ser 'Activo' o 'Inactivo'");
        }
        existente.setEstado(nuevoEstado.trim());
        return aprendizRepository.save(existente);
    }

    @Transactional
    public void eliminar(Long id) {
        Aprendiz existente = obtenerPorId(id);
        aprendizRepository.delete(existente);
    }

    private void normalizarCampos(Aprendiz aprendiz) {
        if (aprendiz.getDocumento() != null) {
            aprendiz.setDocumento(aprendiz.getDocumento().trim());
        }
        if (aprendiz.getNombres() != null) {
            aprendiz.setNombres(aprendiz.getNombres().trim());
        }
        if (aprendiz.getApellidos() != null) {
            aprendiz.setApellidos(aprendiz.getApellidos().trim());
        }
        if (aprendiz.getCorreo() != null) {
            aprendiz.setCorreo(aprendiz.getCorreo().trim());
        }
        if (aprendiz.getTelefono() != null) {
            String tel = aprendiz.getTelefono().trim();
            aprendiz.setTelefono(tel.isEmpty() ? null : tel);
        }
        if (aprendiz.getCiudad() != null) {
            String ciudad = aprendiz.getCiudad().trim();
            aprendiz.setCiudad(ciudad.isEmpty() ? null : ciudad);
        }
        if (aprendiz.getEstado() == null || aprendiz.getEstado().isBlank()) {
            aprendiz.setEstado("Activo");
        } else {
            aprendiz.setEstado(aprendiz.getEstado().trim());
        }
    }
}
