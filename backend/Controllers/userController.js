const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Product = require("../models/Product");

exports.login = async (req, res) => {
    try {
      const { email, password } = req.body;
      // Kullanıcıyı e-posta adresi ile bulun
      const user = await User.findOne({ email });
  
      if (!user) {
        return res.status(401).json({ error: "Geçersiz e-posta veya şifre!" }); 
      }

      const isPasswordMatch = await bcrypt.compare(password, user.password);

      if (!isPasswordMatch) {
        return res.status(401).json({ error: "Geçersiz e-posta veya şifre!" }); 
      }
  
      res.status(200).json({ message: "Giriş başarılı!", userid: user._id });
    } catch (error) {
      res.status(500).json({ error: "Bir hata oluştu." }); 
    }
  };

  exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
          return res.status(400).json({ error: "Bu e-posta adresi zaten kullanılıyor.\n Giriş yapabilirsiniz..." });
        }
        const user = new User({
            name,
            email,
            password,
          });

          await user.save();
        
          res.status(200).json({userid:user._id})
    } catch (error) {
        res.status(500).json({ error: "Bir hata oluştu." });
    }
  }

  exports.addBasket = async (req, res) => {
    try {
        const { userid, itemId, size } = req.body;
        const user = await User.findOne({ _id: userid });
        const product = await Product.findById(itemId);
        // Sepette aynı ürünü kontrol et
        let existingProductIndex = false;
        let exitingIndex = 0;
        user.basket.forEach((item,index)=>{
            if (item._id == itemId && item.sizes[0]==size) {
                existingProductIndex = true;
                exitingIndex = index;
            }
        })
        let basket = [...user.basket]
        if (existingProductIndex) {
            // Eğer aynı ürün varsa, quantity'yi artır
            basket[exitingIndex].quantity += 1;
            user.basket = basket;
            user.markModified("basket")
            await user.save()
        } else {
            // Eğer ürün yoksa, yeni ürünü ekle
            product.quantity=1
            product.sizes=[size.trim()]
            user.basket.push(product);
        }

        await user.save();
        res.status(200).json({ basket: user.basket });
    } catch (error) {
        console.error("Error saving user:", error);  // Hata detaylarını logla
        res.status(500).json({ error: "Bir hata oluştu." });
    }
};

exports.getBasket = async (req, res) => {
    try {
        const {userid}=req.body
        const user =await User.findById(userid)
        const basket = user.basket
        res.status(200).json({basket})
    } catch (error) {
        res.status(500).json({ error: "Bir hata oluştu." });
    }
}
exports.getUserInfo = async (req, res) => {
    try {
        const {userid}=req.body
        const user = await User.findById(userid)
        res.status(200).json({user:{
            name:user.name,
            basketCount:user.basket.length
        }})
    } catch (error) {
        res.status(500).json({ error: "Bir hata oluştu." });
    }
}

exports.removeBasket = async (req, res) => {
    try {
      const { userid, itemid,size } = req.body;
    // İlgili kullanıcıyı bul
    const user = await User.findById(userid);

    if (!user) {
      return res.status(404).json({ message: "Kullanıcı bulunamadı" });
    }

    // Sepetinden item'ı sil (ID'ye göre)
    user.basket = user.basket.filter((item) => {
        if (item._id != itemid) {
            return true
        }else{
            if (item.sizes[0]!=size) {
                return true
            }
            return false
        }
    } );
    // Güncellenmiş kullanıcıyı kaydet
    user.markModified("basket")
    await user.save();

    res.status(200).json({ message: "Item başarıyla silindi", basket: user.basket });
  } catch (error) {
    res.status(500).json({ message: "Item silinirken bir hata oluştu", error });
  }
}

exports.moveBasketToOrders = async (req, res) => {
    try {
        const { userid } = req.body;

        // Kullanıcıyı bul
        const user = await User.findById(userid);

        if (!user) {
            return res.status(404).json({ error: "Kullanıcı bulunamadı." });
        }

        // Sepetteki ürünleri orders dizisine taşı
        const currentTime = new Date();
        user.basket.forEach((item) => {
            user.orders.push({
                ...item,  
                orderTime: currentTime 
            });
        });

        
        user.basket = [];

        // Kullanıcıyı güncelle
        await user.save();

        res.status(200).json({ message: "Sepet başarıyla siparişlere taşındı.", orders: user.orders });
    } catch (error) {
        console.error("Error moving basket to orders:", error);  // Hata detaylarını logla
        res.status(500).json({ error: "Bir hata oluştu." });
    }
};

exports.getOrders = async (req, res) => {
    try {
        const {userid}=req.body
        const user =await User.findById(userid)
        const orders = user.orders
        res.status(200).json({orders})
    } catch (error) {
        res.status(500).json({ error: "Bir hata oluştu." });
    }
}