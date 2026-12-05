package br.com.fiap.resource;

import br.com.fiap.dao.UsuarioDAO;
import br.com.fiap.model.Usuario;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/usuarios")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class UsuarioResource {

    private final UsuarioDAO dao = new UsuarioDAO();

    @GET
    public List<Usuario> getAll() {
        return dao.getAll();
    }

    @GET
    @Path("/{id}")
    public Usuario getById(@PathParam("id") int id) {
        return dao.getById(id);
    }

    @POST
    public Usuario insert(Usuario usuario) {
        dao.insert(usuario);
        return usuario;
    }

    @PUT
    @Path("/{id}")
    public Usuario update(@PathParam("id") int id, Usuario usuario) {
        usuario.setIdUsuario(id);
        dao.update(usuario);
        return usuario;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) {
        dao.delete(id);
    }
}