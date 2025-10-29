import {onAuthStateChanged} from "firebase/auth";
import {useEffect, useState} from "react";
import {Outlet, Navigate} from "react-router-dom";
import {auth} from "../../firebase";
import Loader from "../loader";

const Protected = () => {
  // Aktif kullacınıcının state ini tut
  const [user, setUser] = useState(undefined);

  // Aktif kullanıcının verisini al
  useEffect(() => {
    //  onAuthStateChanged giriş ve çıkış durumlarında kullanıcı verisini getiriyor
    onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
  }, []);

  // Kullanıcı verisi yükleniyorsa ekrana loader bas
  if (user === undefined) return <Loader />;

  // Oturum kapalı ise login sayfasına yönlendir
  // ? Navigate in fonksiyon versiyonunu değil component versiyonun kullanıyoruz (firebase warning ini engellemek için). Sadece return satırlarında kullanılır.
  // ? replace: Yönlendirmeden önce geçmişten siliyor
  if (user === null) return <Navigate to="/login" replace />;

  // Oturum açıksa room sayfayı göster

  // ? Outlet: Kapsayııcı route içerisinde alt route'un elementini gösterir
  return <Outlet context={user} />;
};

export default Protected;
