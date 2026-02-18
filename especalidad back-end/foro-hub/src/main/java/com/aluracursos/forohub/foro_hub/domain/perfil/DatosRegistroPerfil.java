package com.aluracursos.forohub.foro_hub.domain.perfil;

import jakarta.validation.constraints.NotBlank;

public record DatosRegistroPerfil(@NotBlank String nombre) {
}