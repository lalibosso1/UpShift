package br.com.fiap.model;

public class Usuario {

    private int idUsuario;
    private String nome;
    private String email;
    private String senha;
    private String objetivoProfissional;

    public Usuario(int idUsuario, String nome, String email, String senha, String objetivoProfissional) {
    }

    public Usuario(String nome, String email, String senha, String objetivoProfissional) {
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.objetivoProfissional = objetivoProfissional;
    }


    public boolean login(String email, String senha) {
        return this.email.equals(email) && this.senha.equals(senha);
    }

    public int getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(int idUsuario) {
        this.idUsuario = idUsuario;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public String getObjetivoProfissional() {
        return objetivoProfissional;
    }

    public void setObjetivoProfissional(String objetivoProfissional) {
        this.objetivoProfissional = objetivoProfissional;
    }

    // -----------------------------
    // TO STRING
    // -----------------------------
    @Override
    public String toString() {
        return "Usuario{" +
                "idUsuario=" + idUsuario +
                ", nome='" + nome + '\'' +
                ", email='" + email + '\'' +
                ", objetivoProfissional='" + objetivoProfissional + '\'' +
                '}';
    }
}