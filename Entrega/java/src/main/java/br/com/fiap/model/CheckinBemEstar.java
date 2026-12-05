package br.com.fiap.model;

public class CheckinBemEstar {

    private int idCheckin;
    private int idUsuario;
    private String humor;
    private int nivelEstresse;
    private int nivelEnergia;
    private String observacoes;
    private String dataHora;

    public CheckinBemEstar(int idCheckin, int idUsuario, String humor, int nivelEstresse, int nivelEnergia, String observacoes, String dataHora) {}

    public CheckinBemEstar(int idUsuario, String humor, int nivelEstresse, int nivelEnergia, String observacoes) {
        this.idUsuario = idUsuario;
        this.humor = humor;
        this.nivelEstresse = nivelEstresse;
        this.nivelEnergia = nivelEnergia;
        this.observacoes = observacoes;
    }

    public int getIdCheckin() {
        return idCheckin;
    }

    public void setIdCheckin(int idCheckin) {
        this.idCheckin = idCheckin;
    }

    public int getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(int idUsuario) {
        this.idUsuario = idUsuario;
    }

    public String getHumor() {
        return humor;
    }

    public void setHumor(String humor) {
        this.humor = humor;
    }

    public int getNivelEstresse() {
        return nivelEstresse;
    }

    public void setNivelEstresse(int nivelEstresse) {
        this.nivelEstresse = nivelEstresse;
    }

    public int getNivelEnergia() {
        return nivelEnergia;
    }

    public void setNivelEnergia(int nivelEnergia) {
        this.nivelEnergia = nivelEnergia;
    }

    public String getObservacoes() {
        return observacoes;
    }

    public void setObservacoes(String observacoes) {
        this.observacoes = observacoes;
    }

    public String getDataHora() {
        return dataHora;
    }

    public void setDataHora(String dataHora) {
        this.dataHora = dataHora;
    }

    @Override
    public String toString() {
        return "CheckinBemEstar{" +
                "idCheckin=" + idCheckin +
                ", idUsuario=" + idUsuario +
                ", humor='" + humor + '\'' +
                ", nivelEstresse=" + nivelEstresse +
                ", nivelEnergia=" + nivelEnergia +
                ", observacoes='" + observacoes + '\'' +
                ", dataHora='" + dataHora + '\'' +
                '}';
    }
}