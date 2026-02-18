package com.aluracursos.forohub.foro_hub.domain.usuario;

public record DatosDetalleUsuario(Long id, String login, String nombre, String email) {
    public DatosDetalleUsuario(Usuario usuario) {
        this(usuario.getId(), usuario.getLogin(), usuario.getNombre(), usuario.getEmail());
    }
}
