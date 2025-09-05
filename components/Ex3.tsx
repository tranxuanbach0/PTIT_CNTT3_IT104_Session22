import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function BasicExample() {
  return (
    <>
      <div>
              <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="data:image/webp;base64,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" />
        <Card.Body>
          <Card.Title>macbook air</Card.Title>
          <Card.Text>
            Khuyến mãi/Ưu đãi
Tặng 1 Túi chống sốc

Miễn phí Cài đặt phần mềm + office

Vệ sinh miễn phí trọn đời

Miễn phí giao hàng HN + HCM

Giao hàng siêu tốc toàn quốc
          </Card.Text>
          <Button variant="primary">xem chi tiết</Button>
        </Card.Body>
      </Card>
      </div>
      <div>
               <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="https://apple.ngocnguyen.vn/cdn/images/202310/goods_img/macbook-pro-touchbar-16-inch-2019-i9-23ghz-ram-16gb-ssd-512gb-G15363-1696219154177.png" />
        <Card.Body>
          <Card.Title>macbook pro</Card.Title>
          <Card.Text>
            Khuyến mãi/Ưu đãi
Tặng 1 Túi chống sốc

Miễn phí Cài đặt phần mềm + office

Vệ sinh miễn phí trọn đời

Miễn phí giao hàng HN + HCM

Giao hàng siêu tốc toàn quốc
          </Card.Text>
          <Button variant="primary">xem chi tiết</Button>
        </Card.Body>
      </Card>
      </div>
    </>

  );
}

export default BasicExample;