package com.example.gestion_academica.controller;

import com.example.gestion_academica.model.Aprendiz;
import com.example.gestion_academica.service.AprendizService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Controlador REST para las operaciones CRUD y búsqueda parametrizada de aprendices.
 */
@RestController
@RequestMapping("/api/aprendices")
public class AprendizController {

    private final AprendizService aprendizService;

    public AprendizController(AprendizService aprendizService) {
        this.aprendizService = aprendizService;
    }

    @GetMapping
    public ResponseEntity<List<Aprendiz>> listar() {
        return ResponseEntity.ok(aprendizService.listarTodos());
    }

    @GetMapping("/buscar")
    public ResponseEntity<List<Aprendiz>> buscar(@RequestParam(name = "texto") String texto) {
        return ResponseEntity.ok(aprendizService.buscarPorTexto(texto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Aprendiz> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(aprendizService.obtenerPorId(id));
    }

    @PostMapping
    public ResponseEntity<Aprendiz> crear(@Valid @RequestBody Aprendiz aprendiz) {
        Aprendiz creado = aprendizService.crear(aprendiz);
        return ResponseEntity.status(HttpStatus.CREATED).body(creado);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Aprendiz> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody Aprendiz aprendiz
    ) {
        return ResponseEntity.ok(aprendizService.actualizar(id, aprendiz));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Aprendiz> actualizarEstado(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload
    ) {
        String estado = payload != null ? payload.get("estado") : null;
        return ResponseEntity.ok(aprendizService.actualizarEstado(id, estado));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> eliminar(@PathVariable Long id) {
        aprendizService.eliminar(id);
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("mensaje", "Aprendiz eliminado correctamente");
        body.put("id", id);
        return ResponseEntity.ok(body);
    }
}
