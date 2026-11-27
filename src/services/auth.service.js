const USER_PROFILE = {
  id: 1,
  username: 'User',
  email: 'user456@gmai.com',
  firstName: 'User',
  lastName: '',
  image: ''
}

export const login = async (username, password) => {
  const cleanUser = username?.trim()
  const cleanPass = password?.trim()

  if (cleanUser === 'User' && cleanPass === '123456') {
    return {
      data: {
        ...USER_PROFILE,
        accessToken: 'mock-access-token-user-1'
      }
    }
  }

  throw {
    response: {
      status: 400,
      data: { message: 'Username หรือ Password ไม่ถูกต้อง' }
    }
  }
}

export const getMe = async () => {
  return {
    data: { ...USER_PROFILE }
  }
}