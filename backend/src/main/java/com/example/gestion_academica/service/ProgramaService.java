package com.example.gestion_academica.service;

import com.example.gestion_academica.model.Programa;
import com.example.gestion_academica.repository.ProgramaRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Servicio de negocio para la gestión de programas formativos.
 */
@Service
@Transactional(readOnly = true)
public class ProgramaService {

    private final ProgramaRepository programaRepository;

    public ProgramaService(ProgramaRepository programaRepository) {
        this.programaRepository = programaRepository;
    }

    public List<Programa> listarTodos() {
        return programaRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    public Programa obtenerPorId(Long id) {
        return programaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el programa con id " + id
                ));
    }

    @Transactional
    public Programa crear(Programa programa) {
        normalizarCampos(programa);
        if (programaRepository.existsByCodigoIgnoreCase(programa.getCodigo())) {
            throw new BadRequestException(
                    "Código duplicado: ya existe un programa con el código " + programa.getCodigo()
            );
        }
        programa.setId(null);
        return programaRepository.save(programa);
    }

    @Transactional
    public Programa actualizar(Long id, Programa datosNuevos) {
        Programa existente = obtenerPorId(id);
        normalizarCampos(datosNuevos);

        if (programaRepository.existsByCodigoIgnoreCaseAndIdNot(datosNuevos.getCodigo(), id)) {
            throw new BadRequestException(
                    "Código duplicado: ya existe otro programa con el código " + datosNuevos.getCodigo()
            );
        }

        existente.setNombre(datosNuevos.getNombre());
        existente.setCodigo(datosNuevos.getCodigo());
        existente.setNivel(datosNuevos.getNivel());
        existente.setDuracion(datosNuevos.getDuracion());
        existente.setEstado(datosNuevos.getEstado());
        return programaRepository.save(existente);
    }

    @Transactional
    public void eliminar(Long id) {
        Programa existente = obtenerPorId(id);
        programaRepository.delete(existente);
    }

    private void normalizarCampos(Programa programa) {
        if (programa.getNombre() != null) {
            programa.setNombre(programa.getNombre().trim());
        }
        if (programa.getCodigo() != null) {
            programa.setCodigo(programa.getCodigo().trim());
        }
        if (programa.getNivel() != null) {
            programa.setNivel(programa.getNivel().trim());
        }
        if (programa.getEstado() == null) {
            programa.setEstado(true);
        }
    }
}
