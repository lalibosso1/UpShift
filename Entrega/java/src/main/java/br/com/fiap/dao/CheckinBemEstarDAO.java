package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.CheckinBemEstar;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class CheckinBemEstarDAO {

    public void insert(CheckinBemEstar c) {
        String sql = "INSERT INTO checkin_bem_estar (id_usuario, humor, nivel_estresse, nivel_energia, observacoes) " +
                "VALUES (?, ?, ?, ?, ?)";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, c.getIdUsuario());
            ps.setString(2, c.getHumor());
            ps.setInt(3, c.getNivelEstresse());
            ps.setInt(4, c.getNivelEnergia());
            ps.setString(5, c.getObservacoes());

            ps.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public List<CheckinBemEstar> getAllByUser(int idUsuario) {
        List<CheckinBemEstar> lista = new ArrayList<>();
        String sql = "SELECT * FROM checkin_bem_estar WHERE id_usuario = ? ORDER BY data_hora DESC";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, idUsuario);
            ResultSet rs = ps.executeQuery();

            while (rs.next()) {
                CheckinBemEstar c = new CheckinBemEstar(
                        rs.getInt("id_checkin"),
                        rs.getInt("id_usuario"),
                        rs.getString("humor"),
                        rs.getInt("nivel_estresse"),
                        rs.getInt("nivel_energia"),
                        rs.getString("observacoes"),
                        rs.getTimestamp("data_hora").toString()
                );
                lista.add(c);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return lista;
    }

    public CheckinBemEstar getById(int id) {
        String sql = "SELECT * FROM checkin_bem_estar WHERE id_checkin = ?";
        CheckinBemEstar c = null;

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                c = new CheckinBemEstar(
                        rs.getInt("id_checkin"),
                        rs.getInt("id_usuario"),
                        rs.getString("humor"),
                        rs.getInt("nivel_estresse"),
                        rs.getInt("nivel_energia"),
                        rs.getString("observacoes"),
                        rs.getTimestamp("data_hora").toString()
                );
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return c;
    }

    public void update(CheckinBemEstar c) {
        String sql = "UPDATE checkin_bem_estar SET humor = ?, nivel_estresse = ?, nivel_energia = ?, observacoes = ? " +
                "WHERE id_checkin = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, c.getHumor());
            ps.setInt(2, c.getNivelEstresse());
            ps.setInt(3, c.getNivelEnergia());
            ps.setString(4, c.getObservacoes());
            ps.setInt(5, c.getIdCheckin());

            ps.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void delete(int id) {
        String sql = "DELETE FROM checkin_bem_estar WHERE id_checkin = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
