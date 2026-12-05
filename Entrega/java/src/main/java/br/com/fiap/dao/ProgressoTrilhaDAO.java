package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.ProgressoTrilha;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ProgressoTrilhaDAO {

    public void insert(ProgressoTrilha p) {
        String sql = "INSERT INTO PROGRESSO_TRILHA (id_usuario, id_trilha, status, xp) VALUES (?, ?, ?, ?)";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            ps.setInt(1, p.getIdUsuario());
            ps.setInt(2, p.getIdTrilha());
            ps.setString(3, p.getStatus());
            ps.setInt(4, p.getXp());

            ps.executeUpdate();

            ResultSet rs = ps.getGeneratedKeys();
            if (rs.next()) p.setIdProgresso(rs.getInt(1));

        } catch (Exception e) { e.printStackTrace(); }
    }

    public List<ProgressoTrilha> getAll() {
        List<ProgressoTrilha> lista = new ArrayList<>();
        String sql = "SELECT * FROM PROGRESSO_TRILHA";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                lista.add(new ProgressoTrilha(
                        rs.getInt("id_progresso"),
                        rs.getInt("id_usuario"),
                        rs.getInt("id_trilha"),
                        rs.getString("status"),
                        rs.getInt("xp")
                ));
            }

        } catch (Exception e) { e.printStackTrace(); }

        return lista;
    }

    public ProgressoTrilha getById(int id) {
        ProgressoTrilha p = null;
        String sql = "SELECT * FROM PROGRESSO_TRILHA WHERE id_progresso = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                p = new ProgressoTrilha(
                        rs.getInt("id_progresso"),
                        rs.getInt("id_usuario"),
                        rs.getInt("id_trilha"),
                        rs.getString("status"),
                        rs.getInt("xp")
                );
            }

        } catch (Exception e) { e.printStackTrace(); }

        return p;
    }

    public List<ProgressoTrilha> getByUser(int idUsuario) {
        List<ProgressoTrilha> lista = new ArrayList<>();
        String sql = "SELECT * FROM PROGRESSO_TRILHA WHERE id_usuario = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, idUsuario);
            ResultSet rs = ps.executeQuery();

            while (rs.next()) {
                lista.add(new ProgressoTrilha(
                        rs.getInt("idProgresso"),
                        rs.getInt("idUsuario"),
                        rs.getInt("idTrilha"),
                        rs.getString("status"),
                        rs.getInt("xp")
                ));
            }

        } catch (Exception e) { e.printStackTrace(); }

        return lista;
    }

    public void update(ProgressoTrilha p) {
        String sql = "UPDATE PROGRESSO_TRILHA SET status=?, xp=? WHERE id_progresso=?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, p.getStatus());
            ps.setInt(2, p.getXp());
            ps.setInt(3, p.getIdProgresso());

            ps.executeUpdate();

        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        String sql = "DELETE FROM PROGRESSO_TRILHA WHERE id_progresso=?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.executeUpdate();

        } catch (Exception e) { e.printStackTrace(); }
    }
}
