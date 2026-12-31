
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code'
                checkout scm
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests'
                sh 'node --test tests/app.test.js'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image'
                sh 'docker build -t devops-dashboard:latest .'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application'

                sh '''
                    docker stop devops-dashboard || true
                    docker rm devops-dashboard || true

                    docker run -d \
                        --name devops-dashboard \
                        -p 8081:80 \
                        --restart unless-stopped \
                        devops-dashboard:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD pipeline failed. Check console output.'
        }
    }
}
