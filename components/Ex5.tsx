import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';

function AlertDismissibleExample() {
  const [show, setShow] = useState(true);

  if (show) {
    return (
      <>
        <Alert variant="success" onClose={() => setShow(false)} dismissible>
          <p>
            thêm tài khoản thành công
          </p>
        </Alert>
        <br />
        <Alert variant="danger" onClose={() => setShow(false)} dismissible>
          <p>
            xóa tài khoản thành công
          </p>
        </Alert>
       <br />
        <Alert variant="warning" onClose={() => setShow(false)} dismissible>
          <p>
            tên không được để trống
          </p>
        </Alert>
      </>
        
    );
  }
  
  return <Button onClick={() => setShow(true)}>Show Alert</Button>;
}

export default AlertDismissibleExample;