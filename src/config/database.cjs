module.exports = {
    dialect: 'postgres',//banco de dados usado
    host: 'localhost',
    port:5432,//porta padrão do postgress
    username: 'admin',//nome de usuario 
    password: '123456',//senha do usuario
    database: 'dev-burguer-db',//nome do banco de dados
    define: {
        timestamps: true,
        underscored: true,
        underscoredAll: true,
    }, //configuração informando o sequelize como eu quero os dados do meu banco
};