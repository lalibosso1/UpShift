package br.com.fiap.model;

public class Trilha {

    private int idTrilha;
    private String nome;
    private String area;
    private String nivel;

    public Trilha(int idTrilha, String nome, String area, String nivel) {
    }

    public Trilha(String nome, String area, String nivel) {
        this.nome = nome;
        this.area = area;
        this.nivel = nivel;
    }

    public int getIdTrilha() {
        return idTrilha;
    }

    public void setIdTrilha(int idTrilha) {
        this.idTrilha = idTrilha;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getArea() {
        return area;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public String getNivel() {
        return nivel;
    }

    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

    @Override
    public String toString() {
        return "Trilha{" +
                "idTrilha=" + idTrilha +
                ", nome='" + nome + '\'' +
                ", area='" + area + '\'' +
                ", nivel='" + nivel + '\'' +
                '}';
    }
}