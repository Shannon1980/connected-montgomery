pipeline {
  agent any
  tools { nodejs 'node22' }
  options { timestamps(); timeout(time: 20, unit: 'MINUTES') }
  stages {
    stage('Install')   { steps { sh 'npm ci' } }
    stage('Test')      { steps { sh 'npm test' } }
    stage('Typecheck') { steps { sh 'npm run typecheck' } }
    stage('Build')     { steps { sh 'npm run build' } }
    stage('Deploy staging') {
      when { branch 'main' }
      steps { sh 'railway up --service connected-montgomery --environment staging --detach' }
    }
  }
}
