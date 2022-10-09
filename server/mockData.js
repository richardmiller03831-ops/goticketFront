export const statistics = {
  getTicketsData: (eventId) => [
    {
      label: 'Selling',
      value: '10 000/ 7 899',
    },
    {
      label: 'Total income',
      value: '$ 20 000',
    },
    {
      label: 'Booking',
      value: '1 090',
    },
    {
      label: 'Buying',
      value: '67 888',
    },
  ],
  getGuestsData: (eventId) => [
    {
      label: 'Total reguests',
      value: '234 000',
    },
    {
      label: 'Total guests',
      value: '10 000',
    },
    {
      label: 'Women',
      value: '334',
    },
    {
      label: 'Men',
      value: '3 400',
    },
    {
      label: 'Uknown gender',
      value: '5 000',
    },
  ],
  getViewsData: (eventId) => [
    {
      label: 'App',
      value: '10 000/ 7 899',
    },
    {
      label: 'Landing Page',
      value: '$ 20 000',
    },
    {
      label: 'Referals',
      value: '1 090',
    },
    {
      label: 'Other',
      value: '67 888',
    },
  ],
  getTypeOfTickets: (eventId) => ({
    Vip: {
      totalCount: 100,
      currentCount: 30,
      percent: 3,
    },
    Standart: {
      totalCount: 100,
      currentCount: 80,
      percent: 80,
    },
    Exstr: {
      totalCount: 50,
      currentCount: 35,
      percent: 17,
    },
  }),
  getGuestVisitors: (eventId) => ({
    visited: 1000,
    dontVisited: 100,
  }),
  getGuestSex: (eventId) => ({
    women: 80,
    men: 40,
    uknown: 24,
  }),
};

export const ticketsMock = {
  getTicketsList: () => [
    {
      id: 1,
      event: {
        address: 'Uzbekistan, Tashkent',
        endDate: new Date().toISOString(),
        name: 'Uzbek plov',
      },
      user: { name: 'userName', surname: 'userSurname', phone: '+12332222' },
      guests: [{ user: { id: undefined }, paymentStatus: 'pending' }],
      totalCount: 25,
      currentCount: 5,
      serviceCharge: '1',
      type: 'festival',
      price: 10,
    },
    {
      id: 2,
      event: {
        address: 'Uzbekistan, Tashkent',
        endDate: new Date().toISOString(),
        name: 'Uzbek plov',
      },
      user: { name: 'userName', surname: 'userSurname', phone: '+1233222222' },
      guests: [{ user: { id: undefined }, paymentStatus: 'pending' }],
      totalCount: 3,
      currentCount: 1,
      serviceCharge: '0',
      type: 'festival',
      price: 4,
    },
  ],
};

export default { statistics, ticketsMock };
