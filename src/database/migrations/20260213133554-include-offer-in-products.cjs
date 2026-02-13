'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.addColumn('products', 'offer', { 
      type: Sequelize.BOOLEAN,
      defaultValue: false,//os produtos vem com valor padrao falso ou seja fora de oferta
      allowNull: false,
      });
    
  },

  async down (queryInterface) {
    await queryInterface.removeColumn('products', 'offer');
    
  }
};
