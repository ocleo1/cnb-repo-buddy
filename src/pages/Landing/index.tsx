import { Form, Input, Button, Space } from 'tdesign-react';
import type { FormProps } from 'tdesign-react';
import 'tdesign-react/es/style/index.css';
import './index.less';

const { FormItem } = Form;

interface LandingProps {
  onEnter: (value: string) => void;
}

function Landing({ onEnter }: LandingProps) {
  const [form] = Form.useForm();

  const handleSubmit: FormProps['onSubmit'] = (e) => {
    if (e.validateResult === true) {
      const name = form.getFieldValue('name');
      if (name && typeof name === 'string') {
        onEnter(name);
      }
    }
  };

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1>Welcome</h1>
        <Form form={form} onSubmit={handleSubmit} labelWidth={0}>
          <FormItem name="name" rules={[{ required: true, message: '请输入您的姓名' }]}>
            <Input placeholder="Enter your name..." size="large" />
          </FormItem>
          <FormItem>
            <Space style={{ width: '100%' }}>
              <Button type="submit" theme="primary" size="large" block>
                Enter
              </Button>
            </Space>
          </FormItem>
        </Form>
      </div>
    </div>
  );
}

export default Landing;
