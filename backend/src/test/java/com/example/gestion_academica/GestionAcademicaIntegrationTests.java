package com.example.gestion_academica;

import com.example.gestion_academica.controller.HealthController;
import com.example.gestion_academica.repository.AprendizRepository;
import com.example.gestion_academica.repository.ProgramaRepository;
import com.example.gestion_academica.repository.SeedControlRepository;
import com.example.gestion_academica.service.DataInitializer;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import javax.sql.DataSource;
import java.sql.SQLException;
import java.util.Map;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
class GestionAcademicaIntegrationTests {

    @Autowired
    private WebApplicationContext webApplicationContext;

    @Autowired
    private AprendizRepository aprendizRepository;

    @Autowired
    private ProgramaRepository programaRepository;

    @Autowired
    private SeedControlRepository seedControlRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
        aprendizRepository.deleteAll();
        programaRepository.deleteAll();
        seedControlRepository.deleteAll();
    }

    @Test
    void healthEndpointReturnsUpWhenDatabaseIsReachable() throws Exception {
        mockMvc.perform(get("/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"))
                .andExpect(jsonPath("$.database").value("UP"));
    }

    @Test
    void healthEndpointReturns500WhenDatabaseFails() throws Exception {
        DataSource brokenDataSource = mock(DataSource.class);
        when(brokenDataSource.getConnection()).thenThrow(new SQLException("Conexión rechazada"));
        HealthController controller = new HealthController(brokenDataSource);

        ResponseEntity<Map<String, Object>> response = controller.health();
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertEquals("DOWN", response.getBody().get("status"));
    }

    @Test
    void programaCrudAndValidationFlow() throws Exception {
        String createBody = """
                {
                  "nombre": "Análisis y Desarrollo de Software",
                  "codigo": "228106",
                  "nivel": "Tecnólogo",
                  "duracion": 24,
                  "estado": true
                }
                """;

        MvcResult createdResult = mockMvc.perform(post("/api/programas")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.codigo").value("228106"))
                .andReturn();

        JsonNode createdJson = objectMapper.readTree(createdResult.getResponse().getContentAsString());
        long id = createdJson.get("id").asLong();

        mockMvc.perform(get("/api/programas"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].nivel").value("Tecnólogo"));

        String updateBody = """
                {
                  "nombre": "Desarrollo de Software Actualizado",
                  "codigo": "228106",
                  "nivel": "Técnico",
                  "duracion": 15,
                  "estado": false
                }
                """;

        mockMvc.perform(put("/api/programas/{id}", id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updateBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nivel").value("Técnico"))
                .andExpect(jsonPath("$.duracion").value(15))
                .andExpect(jsonPath("$.estado").value(false));

        // Nivel inválido -> 400
        String invalidBody = """
                {
                  "nombre": "Programa Inválido",
                  "codigo": "999999",
                  "nivel": "Doctorado",
                  "duracion": 12,
                  "estado": true
                }
                """;

        mockMvc.perform(post("/api/programas")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.error", containsString("Técnico o Tecnólogo")));

        mockMvc.perform(delete("/api/programas/{id}", id))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/programas/{id}", id))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void aprendizCrudSearchByQueryAndHttpCodesFlow() throws Exception {
        String aprendiz1 = """
                {
                  "documento": "1001234567",
                  "nombres": "Juan David",
                  "apellidos": "Pérez López",
                  "correo": "juan.perez@example.com",
                  "telefono": "3001234567",
                  "fechaNacimiento": "2003-05-15",
                  "ciudad": "Neiva",
                  "estado": "Activo"
                }
                """;

        String aprendiz2 = """
                {
                  "documento": "1002345678",
                  "nombres": "María Fernanda",
                  "apellidos": "Gómez Ruiz",
                  "correo": "maria.gomez@example.com",
                  "telefono": "3109876543",
                  "fechaNacimiento": "2002-08-20",
                  "ciudad": "Pitalito",
                  "estado": "Activo"
                }
                """;

        MvcResult created1 = mockMvc.perform(post("/api/aprendices")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(aprendiz1))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andReturn();

        long id1 = objectMapper.readTree(created1.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(post("/api/aprendices")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(aprendiz2))
                .andExpect(status().isCreated());

        // Búsqueda por nombres
        mockMvc.perform(get("/api/aprendices/buscar").param("texto", "maría"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].documento").value("1002345678"));

        // Búsqueda por apellidos
        mockMvc.perform(get("/api/aprendices/buscar").param("texto", "pérez"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].nombres").value("Juan David"));

        // Búsqueda por documento
        mockMvc.perform(get("/api/aprendices/buscar").param("texto", "100234"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].apellidos").value("Gómez Ruiz"));

        // Búsqueda vacía -> 400
        mockMvc.perform(get("/api/aprendices/buscar").param("texto", "   "))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));

        // Actualización PUT
        String updateAprendiz1 = """
                {
                  "documento": "1001234567",
                  "nombres": "Juan David",
                  "apellidos": "Pérez Morales",
                  "correo": "juan.perez@example.com",
                  "telefono": "3001234567",
                  "fechaNacimiento": "2003-05-15",
                  "ciudad": "Bogotá",
                  "estado": "Activo"
                }
                """;

        mockMvc.perform(put("/api/aprendices/{id}", id1)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updateAprendiz1))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.ciudad").value("Bogotá"));

        // PATCH estado
        mockMvc.perform(patch("/api/aprendices/{id}", id1)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"estado\":\"Inactivo\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.estado").value("Inactivo"));

        // Documento duplicado -> 400
        mockMvc.perform(post("/api/aprendices")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(aprendiz1))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error", containsString("Documento duplicado")));

        // Recurso inexistente -> 404
        mockMvc.perform(get("/api/aprendices/999999"))
                .andExpect(status().isNotFound());

        // Eliminación -> 200
        mockMvc.perform(delete("/api/aprendices/{id}", id1))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/aprendices/{id}", id1))
                .andExpect(status().isNotFound());
    }

    @Test
    void corsAllowsConfiguredFrontendOrigin() throws Exception {
        mockMvc.perform(options("/api/aprendices")
                        .header("Origin", "http://localhost:5500")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5500"));
    }

    @Test
    void dataInitializerSeedsOnlyOnceAndKeepsEmptyTablesAfterDeletion() {
        DataInitializer initializer = new DataInitializer(
                programaRepository,
                aprendizRepository,
                seedControlRepository
        );

        // Primera inicialización sobre base nueva
        initializer.run(null);
        assertEquals(2, programaRepository.count());
        assertEquals(3, aprendizRepository.count());

        // El usuario elimina todos los registros de ambos módulos
        aprendizRepository.deleteAll();
        programaRepository.deleteAll();
        assertEquals(0, aprendizRepository.count());
        assertEquals(0, programaRepository.count());

        // Al reiniciar (nueva ejecución de DataInitializer), no debe recargar datos de ejemplo
        initializer.run(null);
        assertEquals(0, aprendizRepository.count());
        assertEquals(0, programaRepository.count());
    }
}
