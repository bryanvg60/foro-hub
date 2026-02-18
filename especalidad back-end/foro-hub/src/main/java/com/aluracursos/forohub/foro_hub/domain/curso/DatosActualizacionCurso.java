package com.aluracursos.forohub.foro_hub.domain.curso;

import jakarta.validation.constraints.NotNull;

public record DatosActualizacionCurso(
        @NotNull
        Long id,
        String nombre,
        Categoria categoria
) {
}