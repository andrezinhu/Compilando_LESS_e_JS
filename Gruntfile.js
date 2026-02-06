const { set, option } = require('grunt');

module.exports = function (grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        less:{
            development: {
                files: {
                    'dev/styles.css': 'src/styles/main.less'
                }
            },
            production: {
                options: {
                    compress: true
                },
                files: {
                    'dist/styles.min.css': 'src/styles/main.less'
                }
            }
        },
        watch: {
            less:{
                files: ['src/styles/**/*.less'], // ** serve para ver todas as pastas e * para todos os arquivos
                tasks: ['less:development']
            }
        },
        uglify: {
            target: {
                files: {
                    'dist/scripts/main.min.js': ['src/scripts/main.js']
                }
            }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-watch');

    grunt.registerTask('default', ['watch']);
    grunt.registerTask('build', ['uglify', 'less:production']);
}