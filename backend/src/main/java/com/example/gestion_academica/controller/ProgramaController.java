package com.example.gestion_academica.controller;

import com.example.gestion_academica.model.Programa;
import com.example.gestion_academica.service.ProgramaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Controlador REST para las operaciones CRUD de programas de formación.
 */
@RestController
@RequestMapping("/api/programas")
public class ProgramaController {

    private final ProgramaService programaService;

    public ProgramaController(ProgramaService programaService) {
        this.programaService = programaService;
    }

    @GetMapping
    public ResponseEntity<List<Programa>> listar() {
        return ResponseEntity.ok(programaService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Programa> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(programaService.obtenerPorId(id));
    }

    @PostMapping
    public ResponseEntity<Programa> crear(@Valid @RequestBody Programa programa) {
        Programa creado = programaService.crear(programa);
        return ResponseEntity.status(HttpStatus.CREATED).body(creado);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Programa> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody Programa programa
    ) {
        return ResponseEntity.ok(programaService.actualizar(id, programa));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> eliminar(@PathVariable Long id) {
        programaService.eliminar(id);
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("mensaje", "Programa eliminado correctamente");
        body.put("id", id);
        return ResponseEntity.ok(body);
    }
}
