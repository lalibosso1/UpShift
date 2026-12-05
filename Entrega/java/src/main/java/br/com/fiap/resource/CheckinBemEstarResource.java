package br.com.fiap.resource;

import br.com.fiap.dao.CheckinBemEstarDAO;
import br.com.fiap.model.CheckinBemEstar;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/checkins")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class CheckinBemEstarResource {

    private final CheckinBemEstarDAO dao = new CheckinBemEstarDAO();

    @GET
    @Path("/usuario/{idUsuario}")
    public List<CheckinBemEstar> getAllByUser(@PathParam("idUsuario") int idUsuario) {
        return dao.getAllByUser(idUsuario);
    }

    @GET
    @Path("/{id}")
    public CheckinBemEstar getById(@PathParam("id") int id) {
        return dao.getById(id);
    }

    @POST
    public CheckinBemEstar insert(CheckinBemEstar c) {
        dao.insert(c);
        return c;
    }

    @PUT
    @Path("/{id}")
    public CheckinBemEstar update(@PathParam("id") int id, CheckinBemEstar c) {
        c.setIdCheckin(id);
        dao.update(c);
        return c;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) {
        dao.delete(id);
    }
}
