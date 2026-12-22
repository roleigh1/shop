require("dotenv").config();
const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.MYSQL_HOST,
    port: "3306",
    dialect: "mysql",
   timezone: "Europe/Vienna",

    logging: (msg) => {
      console.log(`[Sequelize] ${msg}`);
    },
  }
);
async function authDb() {
  try {
    await sequelize.authenticate();
  } catch (error) {
    console.error("Unable to connect to the database: ", error);
  }
}
authDb();
const SeasonCardsDB = sequelize.define(
  "Info",
  {
    name: {
      type: Sequelize.DataTypes.STRING,
      allowNull: false,
    },
    text: {
      type: Sequelize.DataTypes.STRING,
      allowNull: false,
    },
    image: {
      type: Sequelize.DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "infos",
  }
);

const ProductsDB = sequelize.define(
  "Product",
  {

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    sales: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    unit: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    firstImage: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    secondImage: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    thirdImage: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fourthImage: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },

  },
  {
    tableName: "products",
  }
);

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },

    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    firstName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    lastName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    street: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    plz: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },

    city: {
      type: DataTypes.STRING(70),
      allowNull: false,
    },

    country: {
      type: DataTypes.STRING(70),
      allowNull: false,
    },

    resetPasswordToken: {
      type: DataTypes.STRING(70),
      allowNull: true
    },
    resetPasswordExpires: {
      type: DataTypes.DATE, 
      allowNull: true,
    },
    newsletter: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },


  },
  {
    tableName: "users",
    timestamps: true,
  }
);
const Faq = sequelize.define("Faq", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  question: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  answer: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: "Faq",
  timestamps: true,
});


const Order = sequelize.define(
  "Order",
  {
    email: {
      type: Sequelize.DataTypes.STRING(255),
      allowNull: false,
    },
    item: {
      type: Sequelize.DataTypes.STRING(255),
      allowNull: false,
    },
    total: {
      type: Sequelize.DataTypes.INTEGER,
      allowNull: false,
    },
    firstName: {
      type: Sequelize.DataTypes.STRING(45),
      allowNull: true,
    },
    lastName: {
      type: Sequelize.DataTypes.STRING(100),
      allowNull: true,
    },
    street: {
      type: Sequelize.DataTypes.STRING(255),
      allowNull: true,
    },
    plz: {
      type: Sequelize.DataTypes.STRING(45),
      allowNull: true,
    },
    country: {
      type: Sequelize.DataTypes.STRING(100),
      allowNull: true,
    },
    phone: {
      type: Sequelize.DataTypes.STRING(45),
      allowNull: true,
    },
    cid: {
      type: Sequelize.DataTypes.INTEGER,
      allowNull: true,
    },
    shipped: {
      type: Sequelize.DataTypes.BOOLEAN,
      allowNull: false
    },
    city: {
      type: Sequelize.DataTypes.STRING,
      allowNull: false
    }
  },
  {
    tableName: "orders",
    timestamps: true,
  }
);
const BannerData = sequelize.define(
  "banners",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    headline: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    img: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

  },
  {
    tableName: "banners",
    timestamps: false,
  }
);
const Voucher = sequelize.define(
  "Voucher",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    hashedcode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    vouchertype: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    codeEncrypted: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    discountedgroup: {
      type: DataTypes.STRING,
      allowNull: false
    },
    maxredemptions: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    currentredemptions: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    value: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.fn("NOW"),
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.fn("NOW"),
      onUpdate: Sequelize.fn("NOW"),
    },
  }
)
const VoucherLink = sequelize.define(
  "VoucherURLs",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    redeemToken: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.fn("NOW"),
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.fn("NOW"),
      onUpdate: Sequelize.fn("NOW"),
    },
    validityfrom: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    validitytill: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    voucherId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    bannerColor: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bannerContent: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bannerHeadline: {
      type: DataTypes.STRING,
      allowNull: false
    },
    bannerText: {
      type: DataTypes.STRING,
      allowNull: false
    },

  }

)

const FinishedOrders = sequelize.define(
  "Finishedorders",
  {
    email: {
      type: Sequelize.DataTypes.STRING(255),
      allowNull: false,
    },
    item: {
      type: Sequelize.DataTypes.STRING(255),
      allowNull: false,
    },
    total: {
      type: Sequelize.DataTypes.INTEGER,
      allowNull: false,
    },
    firstName: {
      type: Sequelize.DataTypes.STRING(45),
      allowNull: true,
    },
    lastName: {
      type: Sequelize.DataTypes.STRING(100),
      allowNull: true,
    },
    street: {
      type: Sequelize.DataTypes.STRING(255),
      allowNull: true,
    },
    plz: {
      type: Sequelize.DataTypes.STRING(45),
      allowNull: true,
    },
    country: {
      type: Sequelize.DataTypes.STRING(100),
      allowNull: true,
    },
    phone: {
      type: Sequelize.DataTypes.STRING(45),
      allowNull: true,
    },
    cid: {
      type: Sequelize.DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "finishedorders",
    timestamps: true,
  }
);


const BillingAddress = sequelize.define("BillingAddress", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  cid: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  firstName: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  lastName: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  street: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  plz: {
    type: DataTypes.STRING(45),
    allowNull: false
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  orderId: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: "billingAddress",
  timestamps: false
});
const ShippingAddress = sequelize.define("shippingAdresses", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  cid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  firstName: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  lastName: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  street: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  plz: {
    type: DataTypes.STRING(45),
    allowNull: true
  },
  orderId: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: "shippingAdresses",
  timestamps: false
});
const ProfileImg = sequelize.define(
  "profileImages",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    cid: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  },
  {
    tableName: "profileImages",
    timestamps: true,
  }

)
const Wishlist = sequelize.define(
  "Wishlist",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    cid: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    productId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "wishlist",
    timestamps: true,
  }

);
const NewsletterNoneCustomer = sequelize.define(
  "NewsletterNoneCustomer",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    newsletter: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "newsletterNoneCustomer",
    timestamps: true,
  }
);

const VoucherUsage = sequelize.define("VoucherUsage", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },

  voucherID: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  mailAdress: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
},
  {
    tableName: "VoucherUsage",
    timestamps: true,
  }

);

module.exports = {
  NewsletterNoneCustomer,
  BannerData,
  SeasonCardsDB,
  ProductsDB,
  Order,
  Voucher,
  VoucherLink,
  Faq,
  User,
  FinishedOrders,
  BillingAddress,
  ShippingAddress,
  Wishlist,
  ProfileImg,
  VoucherUsage

};
