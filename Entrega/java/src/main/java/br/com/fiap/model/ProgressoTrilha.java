package br.com.fiap.model;

public class ProgressoTrilha {

    private int idProgresso;
    private int idUsuario;
    private int idTrilha;
    private String status;
    private int xp;

    public ProgressoTrilha(int idProgresso, int idUsuario, int idTrilha, String status, int xp) {
    }

    public ProgressoTrilha(int idUsuario, int idTrilha, String status, int xp) {
        this.idUsuario = idUsuario;
        this.idTrilha = idTrilha;
        this.status = status;
        this.xp = xp;
    }

    public int getIdProgresso() {
        return idProgresso;
    }

    public void setIdProgresso(int idProgresso) {
        this.idProgresso = idProgresso;
    }

    public int getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(int idUsuario) {
        this.idUsuario = idUsuario;
    }

    public int getIdTrilha() {
        return idTrilha;
    }

    public void setIdTrilha(int idTrilha) {
        this.idTrilha = idTrilha;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public int getXp() {
        return xp;
    }

    public void setXp(int xp) {
        this.xp = xp;
    }

    @Override
    public String toString() {
        return "ProgressoTrilha{" +
                "idProgresso=" + idProgresso +
                ", idUsuario=" + idUsuario +
                ", idTrilha='" + idTrilha + '\'' +
                ", status=" + status +
                ", xp=" + xp +
                '}';
    }
}