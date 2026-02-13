'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   
     await queryInterface.createTable('products', { 
      id: {
        type: Sequelize.INTEGER,//1,2,3 vai colocart o id na sequencia em que forem criados 
        allowNull: false,
        primaryKey: true,// se o id for um identificador unico
        autoIncrement: true, //vai implementa o id umpor um
      },
      name: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      price: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      path: {
        type: Sequelize.STRING(),//onde vai ser a imagem do produto
        allowNull: false,
      },
      category: {
        type: Sequelize.STRING(),
        allowNull: false,
      },
      created_at:{
        type: Sequelize.DATE(),
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE(),
        allowNull: false,
      },
    });
     
  },

  async down (queryInterface) {
    
      await queryInterface.dropTable('products');
  },
     
};
