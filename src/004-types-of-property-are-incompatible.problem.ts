const createRoutes = (config: {
  routes: {
    path: string;
    component: string;
  }[];
}) => {};

const routingConfig = {
  routes: [
    {
      path: "home",
      component: "HomeComponent",
    },
    {
      path: "about",
      component: "AboutComponent",
    },
    {
      path: "contact",
      component: "ContactComponent",
    },
  ],
};

createRoutes(routingConfig);
