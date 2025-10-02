// Write your JS code here
import Cookies from 'js-cookie'
import {Redirect, withRouter} from 'react-router-dom'

import './index.css'

const Login = props => {
  const setCookiesforToken = jwtToken => {
    const {history} = props
    Cookies.set('jwt_token', jwtToken, {expires: 20, path: '/'})
    history.replace('/')
  }

  const loginbtn = async () => {
    const userDetails = {
      username: 'rahul',
      password: 'rahul@2021',
    }
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const responce = await fetch(apiUrl, options)

    if (responce.ok === true) {
      const data = await responce.json()
      setCookiesforToken(data.jwt_token)
    }
  }

  return (
    <div>
      <h1>Please Login</h1>
      <button type="button" onClick={loginbtn}>
        Login with Sample Creds
      </button>
    </div>
  )
}

export default withRouter(Login)
