import configureStore from "redux-mock-store";
import Content from "../pages/detail/content";
import {thunk} from "redux-thunk";
import {render, screen} from "@testing-library/react";
import {Provider} from "react-redux";
import {mockCountryData} from "../utils/constants";

// sahte store oluşturmaya yarayan fonksiyon
const createMockStore = configureStore({thunk});

it("store yüklenme durumundayken ekrana loader gelir", () => {
  // test senaryosuna uygun mockstore oluştur
  const mockStore = createMockStore({
    isLoading: true,
    error: null,
    data: null,
  });

  //   component'i renderla
  render(
    <Provider store={mockStore}>
      <Content />
    </Provider>
  );

  // ekrana loader geldi mi
  screen.getByTestId("loader");
});

it("store hata durumundayken ekrana hata mesajı gelir", () => {
  // test senaryosuna uygun mockStore oluştur
  const mockStore = createMockStore({
    isLoading: false,
    error: "Ülke bulunamadı",
    data: null,
  });

  //   componenti renderle
  render(
    <Provider store={mockStore}>
      <Content />
    </Provider>
  );

  //   ekrana hata nesajı geldi mi
  screen.getByText("Ülke bulunamadı");
});

it("store'dan veri gelmesi durumunda her bir değer ekrana basılır", () => {
  // bu test senaryosuna uygun mockStore oluştur
  const mockStore = createMockStore({
    isLoading: false,
    error: false,
    data: mockCountryData,
  });

  // componenti renderla
  render(
    <Provider store={mockStore}>
      <Content />
    </Provider>
  );

  // data nesnesini diziye çevir ve flag dizisini diziden çıkar
  const arr = Object.entries(mockCountryData).filter(([key]) => key !== "flag");

  // dizideki her bir key ve value değeri ekrana basılıyor mu
  arr.forEach((item) => {
    // ekrana itemın key değeri ekrana basılıyor mu
    screen.getByText(item[0]);

    // ekrana itemın value değeri ekrana basılıyor mu
    screen.getByText(item[1]);
  });
});
