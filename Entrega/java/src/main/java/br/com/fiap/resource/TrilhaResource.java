package br.com.fiap.resource;

import br.com.fiap.dao.TrilhaDAO;
import br.com.fiap.model.Trilha;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/trilhas")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class TrilhaResource {

    private final TrilhaDAO dao = new TrilhaDAO();

    @GET
    public List<Trilha> getAll() {
        return dao.getAll();
    }

    @GET
    @Path("/{id}")
    public Trilha getById(@PathParam("id") int id) {
        return dao.getById(id);
    }

    @POST
    public Trilha insert(Trilha trilha) {
        dao.insert(trilha);
        return trilha;
    }

    @PUT
    @Path("/{id}")
    public Trilha update(@PathParam("id") int id, Trilha trilha) {
        trilha.setIdTrilha(id);
        dao.update(trilha);
        return trilha;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) {
        dao.delete(id);
    }
}