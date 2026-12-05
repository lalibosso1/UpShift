package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.Usuario;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class UsuarioDAO {

    public void insert(Usuario u) {
        String sql = "INSERT INTO USUARIO (nome, email, senha, objetivo_profissional) VALUES (?, ?, ?, ?)";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            ps.setString(1, u.getNome());
            ps.setString(2, u.getEmail());
            ps.setString(3, u.getSenha());
            ps.setString(4, u.getObjetivoProfissional());
            ps.executeUpdate();

            ResultSet rs = ps.getGeneratedKeys();
            if (rs.next()) u.setIdUsuario(rs.getInt(1));

        } catch (Exception e) { e.printStackTrace(); }
    }

    public List<Usuario> getAll() {
        List<Usuario> usuarios = new ArrayList<>();
        String sql = "SELECT * FROM USUARIO";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                usuarios.add(new Usuario(
                        rs.getInt("idUsuario"),
                        rs.getString("nome"),
                        rs.getString("email"),
                        rs.getString("senha"),
                        rs.getString("objetivoProfissional")
                ));
            }

        } catch (Exception e) { e.printStackTrace(); }

        return usuarios;
    }

    public Usuario getById(int id) {
        Usuario u = null;
        String sql = "SELECT * FROM USUARIO WHERE id_usuario = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                u = new Usuario(
                        rs.getInt("idUsuario"),
                        rs.getString("nome"),
                        rs.getString("email"),
                        rs.getString("senha"),
                        rs.getString("objetivoProfissional")
                );
            }

        } catch (Exception e) { e.printStackTrace(); }

        return u;
    }

    public Usuario getByEmail(String email) {
        Usuario u = null;
        String sql = "SELECT * FROM USUARIO WHERE email = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, email);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                u = new Usuario(
                        rs.getInt("idUsuario"),
                        rs.getString("nome"),
                        rs.getString("email"),
                        rs.getString("senha"),
                        rs.getString("objetivoProfissional")
                );
            }

        } catch (Exception e) { e.printStackTrace(); }

        return u;
    }

    public boolean emailExists(String email) {
        boolean exists = false;
        String sql = "SELECT COUNT(*) FROM USUARIO WHERE email = ?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, email);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) exists = rs.getInt(1) > 0;

        } catch (Exception e) { e.printStackTrace(); }

        return exists;
    }

    public void update(Usuario u) {
        String sql = "UPDATE USUARIO SET nome=?, email=?, senha=?, objetivo_profissional=? WHERE id_usuario=?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, u.getNome());
            ps.setString(2, u.getEmail());
            ps.setString(3, u.getSenha());
            ps.setString(4, u.getObjetivoProfissional());
            ps.setInt(5, u.getIdUsuario());
            ps.executeUpdate();

        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        String sql = "DELETE FROM USUARIO WHERE id_usuario=?";

        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.executeUpdate();

        } catch (Exception e) { e.printStackTrace(); }
    }
}