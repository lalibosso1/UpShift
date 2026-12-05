package br.com.fiap.resource;

import br.com.fiap.dao.ProgressoTrilhaDAO;
import br.com.fiap.model.ProgressoTrilha;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/progresso")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ProgressoTrilhaResource {

    private final ProgressoTrilhaDAO dao = new ProgressoTrilhaDAO();

    @GET
    public List<ProgressoTrilha> getAll() {
        return dao.getAll();
    }

    @GET
    @Path("/{id}")
    public ProgressoTrilha getById(@PathParam("id") int id) {
        return dao.getById(id);
    }

    @POST
    public ProgressoTrilha insert(ProgressoTrilha p) {
        dao.insert(p);
        return p;
    }

    @PUT
    @Path("/{id}")
    public ProgressoTrilha update(@PathParam("id") int id, ProgressoTrilha p) {
        p.setIdProgresso(id);
        dao.update(p);
        return p;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) {
        dao.delete(id);
    }
}