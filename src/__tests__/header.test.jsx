import {queryByTestId, render, screen} from "@testing-library/react";
import Header from "../pages/detail/header";
import {Provider} from "react-redux";
import {BrowserRouter} from "react-router-dom";
import configureStore from "redux-mock-store";
import {thunk} from "redux-thunk";
import {mockCountryData} from "../utils/constants";

// Sahte store oluşturma fonksiyonunu elde ettik
const createMockStore = configureStore([thunk]);

it("store yüklenme durumundayken loader gelir", () => {
  // bu teste özel loading durumunda sahte bir store oluşturacağız
  const mockStore = createMockStore({isLoading: true, data: null});

  render(
    // Provider'ı main.jsx de tüm projeyi kapsadık. Fakat React Redux kullandığımızdan dolayı test aşamasında da tanımlamamız gerekiyor
    <Provider store={mockStore}>
      {/* React Router Dom' dan gelen Link componentini header da kullandığımız için BrowserRouter da import etmemiz gerekiyor */}
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    </Provider>
  );

  // ekranda loader geliyor mu
  screen.getByTestId("loader");
});

it("store'a veri geldiğinden ekrana ülke ismi ve bayrağı gelir", () => {
  // bu teste özel detay verilerine sahip sahte store oluşturalım
  const mockStore = createMockStore({
    isLoading: false,
    data: mockCountryData,
  });

  // componenti renderla
  render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    </Provider>
  );

  // loader'ın ekranda olmadığından emin ol
  // bir elemanın ekranda olmadığını query ile test ederiz
  const loader = screen.queryByTestId("loader");

  expect(loader).toBeNull();

  // ? ülke ismi ekranda mı - V1
  // ? screen.getByRole("heading");
  // ? expect(title).toHaveTextContent("Türkiye");

  // ülke ismi ekranda mı - V2
  // ? bir elementi alırken içerisindeki yazı içeriğine göre alıyorsak yazı ekranda mı diye kontrol etmeye gerek yok. screen.getByRole diyerek kontrol ettiğimiz için eğer o yazı yoksa testi geçemez.
  // name yerine "Türkiye" yazmak yerine "mockCountryData.country" yazarak dinamik hale getirebiliriz
  screen.getByRole("heading", {name: "Türkiye"});

  //  ülke bayrağı ekranda mı
  const img = screen.getByAltText(mockCountryData.flag.alt);

  //  ülke bayrağının src (kaynağı) doğru mu
  expect(img).toHaveAttribute("src", mockCountryData.flag.png);
});
