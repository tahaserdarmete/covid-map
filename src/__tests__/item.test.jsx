import {render, screen} from "@testing-library/react";
import Item from "../pages/home/item";

// Normal şartlarda bir prop u kullanırken hangi propları gönderiyorsak normalde gönderdiğimiz değerlere benzer proplar göndeririz
test("Gönderilen proplar doğru şekilde kullanılır", () => {
  // test edilecek bileşeni renderla
  render(<Item color="text-blue-500" text="Toplam Test" value="890M" />);

  // gerekli elementleri çağır
  const icon = screen.getByRole("svg");
  const span = screen.getByRole("span");
  const h2 = screen.getByRole("heading");

  // color propu ile gelen değer icon classına var mı
  expect(icon).toHaveClass("text-blue-500");

  // text propu ile gelen değer span a yazıldı mı
  expect(span).toHaveTextContent("Toplam Test");

  // value propu ile gelen değer h2 ye yazıldı mı
  expect(h2).toHaveTextContent("890M");
});
