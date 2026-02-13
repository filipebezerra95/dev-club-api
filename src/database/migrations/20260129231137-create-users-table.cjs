'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        primaryKey: true, //identificador primario
        allowNull: false,//este campo nao pode ficar nulo
        type: Sequelize.UUID,//tipo que sera o id que nesse caso vai ser um alfa numerico definido pelo sequelize
        defaultValue: Sequelize.UUIDV4//o id aleatorio que o sequelize ira gerar
      },
      name: {
        type: Sequelize.STRING,//tipo do dadto que sera um texto
        allowNull: false,// nao pode ficar nulo
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,// esse valor nao podera ser repetido dentro do banco de dados
      },
      password_hash: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      admin: {
        type: Sequelize.BOOLEAN,//os cargos que o admin vai fazer o controle e o tipo e verdadeiro ou falso
        defaultValue: false,//valor padrao so mente os usuarios que eu quero que seja admin vou passar o valor true
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false
      },// data em que o usuario foi criado
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false
      }//data em que o usuario alterou algum dado
    });
     
  },

  async down (queryInterface) {
    await queryInterface.dropTable('users');
     
  }
};

// up => subir, configurar
//dowmn => para baixo,desfazer derrubar