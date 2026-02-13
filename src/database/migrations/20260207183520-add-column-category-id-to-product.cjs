'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('products', 'category_id', {
       type: Sequelize.INTEGER,
       references: { // referenciando que ela vai ser um id da tabela categories
        model: 'categories',
        key: 'id',//na tabela principal esse id sera chave estrangeira
       },
       onUpdate: 'CASCADE',//quando atualizar a categories vai atualizar a relação do produto
       onDelete: 'SET NULL', // quando a categoria for deletada vai ser passado para nulo
      
      });
    
  },

  async down (queryInterface) {
   await queryInterface.removeColumn('products', 'category_id');
    
  }
};
