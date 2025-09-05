import React from "react";
import { Form, Button, Row, Col } from "react-bootstrap";

export default function RegisterForm() {
  return (
    <div className="container mt-5" style={{ maxWidth: 600 }}>
      <h3 className="text-center mb-4">Đăng ký tài khoản</h3>
      <Form>
        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Nhập email" />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control type="password" placeholder="Nhập mật khẩu" />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Họ và tên</Form.Label>
          <Form.Control placeholder="Ví dụ: Nguyễn Văn A" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Địa chỉ</Form.Label>
          <Form.Control placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
        </Form.Group>

        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Thành phố</Form.Label>
              <Form.Select>
                <option>Hà Nội</option>
                <option>Hồ Chí Minh</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Quận</Form.Label>
              <Form.Select>
                <option>Thanh Xuân</option>
                <option>Cầu Giấy</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Mã bưu điện</Form.Label>
              <Form.Control />
            </Form.Group>
          </Col>
        </Row>

        <Button variant="primary" type="submit" className="w-100">
          Submit
        </Button>
      </Form>
    </div>
  );
}
