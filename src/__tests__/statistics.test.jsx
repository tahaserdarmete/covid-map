// mock'lamak istediğimiz değişkeni import ederiz
import {render, screen, waitFor} from "@testing-library/react";
import {totalApi} from "../utils/api";
import Statistics from "../pages/home/statistics";

// api istediğini atana get fonksiyonu yerine sahte bir fonksiyon koy(mock)
jest.mock("../utils/api", () => ({
  totalApi: {get: jest.fn()},
}));

/* 
 ! Mock
 ? Yazdığımız testlerde aği istekleri gibi dış etkenlerden tamamen bağımsız olmalı, yani api'den gelecek olan cevap testin sonucunu etkilelememeli
 ? Yani api'den yanıt geliyor mu testi değil,  o yanıt gelince arayüz doğru şekilde güncelleniyor mu testleri yapacağız
 ? API isteği atan fonksiyonu "mock" layıp apinin döndüreceği cevabı biz belirleyeceğiz. Bu sayede test ortamında gerçek api isteği atmadan sahte verilerle arayüz güncellemelerini test edebileceğiz
*/

test("bileşen render olduğunda ekrana loader gelir", () => {
  // sahte fonksiyonun çağrıldığında promise(yükleniyor) döndürmesini istedik
  totalApi.get.mockReturnValue(new Promise(() => {}));

  // bileşeni renderla
  render(<Statistics />);

  //ekranda loader component var mı
  screen.getByTestId("loader");
});

test("api'dan hata gelirse ekrana hata mesajı gelir", async () => {
  // mock fonksiyonu çağrıldığında hata döndürsün
  totalApi.get.mockRejectedValue(new Error("Bağlantı zaman aşımına uğradı"));

  // bileşeni renderla
  render(<Statistics />);

  // ekrana hata mesajı geliyor mu
  waitFor(() => screen.getByText("Üzgünüz bir hata oluştu"));
});

test("api'dan veri gelirse ekrana istatistikler gelir", () => {});
