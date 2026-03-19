pipeline {
    agent any

    stages {
        stage('Checkout'){
            steps {
                echo "Checkout from github ..."
                git branch:'main' , uri:'https://github.com/rino21/BACKEND_DEVOPS_TEST.git'
            }
        }
        stage('clean'){
            steps {
                sh "docker-compose down || true"
                echo "Reintialiser"
            }
        }
        stage('run and build'){
            steps {
                sh "docker-compose up --build -d"
                echo "Build Terminer"
            }
        }
    }
}