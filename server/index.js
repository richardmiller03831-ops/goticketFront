import axios from 'axios';

import axiosJwt from '@Plugins/axios/axiosJwt';

axios.defaults.baseURL = 'https://go-ticket-back.herokuapp.com';

const auth = {
  getCode: async (phone) => await axios.post('/auth/send-code', { phone }),
  signIn: async (phone, code) =>
    await axios.post('/auth/login', { phone, code }),
  signUp: async (name, surname, phone, email, birthday, IDcode, instagram) =>
    await axios.post('/auth/register', {
      name,
      surname,
      phone,
      email,
      birthday,
      IDcode,
      instagram,
    }),
};

const user = {
  getUser: async (id) => await axios.get(`/user/${id}`),
  getUserProfile: async () => await axiosJwt.get(`/user/profile`),
  addPayment:  async (data) => await axiosJwt.post('/user/add-payment', data),
  getPayments: async () => await axiosJwt.get('/user/payments'),
  removePayment: async (id) => await axiosJwt.delete('/user/payments', {id})
};

const bank = {
    getBankAccounts: async () => await axiosJwt.get('/bank'),
    getBankAccountById: async (id) => await axiosJwt.get(`/bank?id=${id}`),
    addBankAccounts: async (data) => await axiosJwt.post('/bank', data),
    removeBankAccounts: async (id) => await axiosJwt.delete('/bank', {id})
}

const guest = {
  getList: async (eventId) => await axios.get(`/guest?eventId=${eventId}`),
  setStatus: async ({ id, status }) =>
    await axiosJwt.put('/guest/status', { id, status }),
  getById: async (id) => await axios.get(`/guest?id=${id}`),
  // getList: async (id) => await axios.get(`/guest?id=${id}`),
};

const profile = {
  updateProfile: async (data) => await axiosJwt.put('/user/profile', data),
};

const ticket = {
  getList: async () => await axios.get('/ticket'),
  getTicket: async (id) => await axios.get(`/ticket?id=${id}`),
  getMyTickets: async () => await axiosJwt.get('/ticket/my'),
  buy: async (id, tickets) =>
    await axios.post('/event/buy-tickets', {
      id,
      tickets,
    }),
};

const event = {
  getMe: async () => await axiosJwt.get('/event/me'),
  geEvents: async () => await axios.get('/event'),
  getList: async (query = '') => await axios.get(`/event${query}`),
  getTickets: async (id) => await axios.get(`/event/tickets?id=${id}`),
  buyTickets: async (data) => await axiosJwt.post('/event/buy-tickets', data),
  create: async (
    name,
    shortDescription,
    fullDescription,
    startDate,
    endDate,
    files,
    type,
    bank,
    address,
    isPrivate,
    isHidden,
    requiredAdditionalInfo,
    location,
    tickets,
    coupons,
    editors
  ) =>
    await axiosJwt.post('/event', {
      name,
      shortDescription,
      fullDescription,
      startDate,
      endDate,
      demoLinks: [],
      files,
      type,
      bank,
      address,
      isPrivate,
      isHidden,
      requiredAdditionalInfo,
      location,
      tickets,
      coupons,
      editors,
    }),
};

const staticFile = {
    getStatic: (filePath) => `https://go-ticket-back.herokuapp.com/${filePath}`
}

export { auth, user, guest, ticket, event, profile, bank, staticFile };
