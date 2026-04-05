import './index.less';

import { Form, Input, Button, Space, MessagePlugin } from 'tdesign-react';
import { Store } from '@tauri-apps/plugin-store';
import { useCallback, useState } from 'react';

import type { SubmitContext } from 'tdesign-react';

const { FormItem } = Form;

interface LandingProps {
  onEnter: (token: string) => void;
}

function Landing({ onEnter }: LandingProps) {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCallback(
    async (e: SubmitContext) => {
      if (e.validateResult !== true || submitting) {
        return;
      }

      const token = form.getFieldValue('token');
      if (!token || typeof token !== 'string') {
        return;
      }

      try {
        setSubmitting(true);
        const store = await Store.load('store.json');
        await store.set('cnbToken', token);
        await store.save();
        onEnter(token);
      } catch (error) {
        console.error('Failed to save token:', error);
        void MessagePlugin.error('Token 保存失败，请稍后重试');
      } finally {
        setSubmitting(false);
      }
    },
    [form, onEnter, submitting]
  );

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1>Welcome</h1>
        <Form form={form} onSubmit={handleSubmit} labelWidth={0}>
          <FormItem name="token" rules={[{ required: true, message: '请输入您的 Token' }]}>
            <Input placeholder="Enter your token..." size="large" />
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
