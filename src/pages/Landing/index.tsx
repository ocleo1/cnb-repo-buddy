import './index.less';

import { Form, Input, Button, Space, MessagePlugin } from 'tdesign-react';
import { Store } from '@tauri-apps/plugin-store';
import { useCallback, useState } from 'react';

import { useTranslation } from 'react-i18next';
import { getUserInfoWithFetch } from '@/apis/users/get-user-info';
import { getByIdWithFetch } from '@/apis/repositories/get-by-id';
import { createHeaders } from '@/request';

import type { SubmitContext } from 'tdesign-react';
import type { DtoUsersResult } from '@/interfaces/dto.usersresult';
import type { DtoRepos4User } from '@/interfaces/dto.repos4user';

const { FormItem } = Form;

const STORE_KEY_CNB_TOKEN = 'cnbToken';
const STORE_KEY_REPO_PATH = 'repoPath';

interface LandingProps {
  onEnter: (token: string) => void;
  setRepoPath: (repoPath: string) => void;
  setRepoDetails: (repoDetails: DtoRepos4User) => void;
  setUserInfo: (userInfo: DtoUsersResult | null) => void;
}

function Landing({ onEnter, setRepoPath, setRepoDetails, setUserInfo }: LandingProps) {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCallback(
    async (e: SubmitContext) => {
      if (e.validateResult !== true || submitting) {
        return;
      }

      const token = form.getFieldValue(STORE_KEY_CNB_TOKEN);
      if (!token || typeof token !== 'string') {
        return;
      }

      const repoPath = form.getFieldValue(STORE_KEY_REPO_PATH);
      if (!repoPath || typeof repoPath !== 'string') {
        return;
      }

      try {
        setSubmitting(true);

        const { result, error, status } = await getUserInfoWithFetch(createHeaders(token));

        if (status === 401) {
          // Clear token from form and store
          form.setFieldsValue({ [STORE_KEY_CNB_TOKEN]: '' });
          const store = await Store.load('store.json');
          await store.delete(STORE_KEY_CNB_TOKEN);
          await store.save();
          void MessagePlugin.error(t('landing.errorTokenInvalid'));
          return;
        }

        if (error !== null) {
          void MessagePlugin.error(t('landing.errorUserInfo'));
          return;
        }

        setUserInfo?.(result);

        // Fetch repo details — stay on landing if unavailable
        const repoResult = await getByIdWithFetch(repoPath, createHeaders(token));
        if (repoResult.error !== null || !repoResult.result) {
          void MessagePlugin.error(t('landing.errorRepoNotFound'));
          return;
        }

        const store = await Store.load('store.json');
        await store.set(STORE_KEY_CNB_TOKEN, token);
        await store.set(STORE_KEY_REPO_PATH, repoPath);
        await store.save();
        setRepoDetails(repoResult.result);
        setRepoPath(repoPath);
        onEnter(token);
      } catch (error) {
        console.error('Failed to verify repo or save data:', error);
        void MessagePlugin.error(t('landing.errorVerifyFailed'));
      } finally {
        setSubmitting(false);
      }
    },
    [form, onEnter, setRepoDetails, setRepoPath, setUserInfo, submitting]
  );

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1>{t('landing.title')}</h1>
        <Form form={form} onSubmit={handleSubmit} labelWidth={0}>
          <FormItem name={STORE_KEY_CNB_TOKEN} rules={[{ required: true, message: t('landing.tokenRequired') }]}>
            <Input placeholder={t('landing.tokenPlaceholder')} size="large" />
          </FormItem>
          <FormItem name={STORE_KEY_REPO_PATH} rules={[{ required: true, message: t('landing.repoPathRequired') }]}>
            <Input placeholder={t('landing.repoPathPlaceholder')} size="large" />
          </FormItem>
          <FormItem>
            <Space style={{ width: '100%' }}>
              <Button type="submit" theme="primary" size="large" block>
                {t('landing.enter')}
              </Button>
            </Space>
          </FormItem>
        </Form>
      </div>
    </div>
  );
}

export default Landing;
