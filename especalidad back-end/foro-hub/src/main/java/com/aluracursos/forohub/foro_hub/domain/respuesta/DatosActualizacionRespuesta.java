package com.aluracursos.forohub.foro_hub.domain.respuesta;

import jakarta.validation.constraints.NotBlank;

public record DatosActualizacionRespuesta(@NotBlank String mensaje) {

}
