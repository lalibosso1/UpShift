package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.Trilha;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class TrilhaDAO {

    public void insert(Trilha t) {
        String sql = "INSERT INTO TRILHA (nome, area, nivel) VALUES (?, ?, ?)";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            ps.setString(1, t.getNome());
            ps.setString(2, t.getArea());
            ps.setString(3, t.getNivel());
            ps.executeUpdate();

            ResultSet rs = ps.getGeneratedKeys();
            if (rs.next()) t.setIdTrilha(rs.getInt(1));

        } catch (Exception e) { e.printStackTrace(); }
    }

    public List<Trilha> getAll() {
        List<Trilha> trilhas = new ArrayList<>();
        String sql = "SELECT * FROM TRILHA";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                trilhas.add(new Trilha(
                        rs.getInt("id_trilha"),
                        rs.getString("nome"),
                        rs.getString("area"),
                        rs.getString("nivel")
                ));
            }

        } catch (Exception e) { e.printStackTrace(); }

        return trilhas;
    }

    public Trilha getById(int id) {
        Trilha t = null;
        String sql = "SELECT * FROM TRILHA WHERE id_trilha = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                t = new Trilha(
                        rs.getInt("idTrilha"),
                        rs.getString("nome"),
                        rs.getString("area"),
                        rs.getString("nivel")
                );
            }

        } catch (Exception e) { e.printStackTrace(); }

        return t;
    }

    public void update(Trilha t) {
        String sql = "UPDATE TRILHA SET nome=?, area=?, nivel=? WHERE id_trilha=?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, t.getNome());
            ps.setString(2, t.getArea());
            ps.setString(3, t.getNivel());
            ps.setInt(4, t.getIdTrilha());
            ps.executeUpdate();

        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        String sql = "DELETE FROM TRILHA WHERE id_trilha=?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.executeUpdate();

        } catch (Exception e) { e.printStackTrace(); }
    }
}
