import { Switch } from 'tdesign-react';
import { useTranslation } from 'react-i18next';
import { setLanguage } from '@/helpers/language';

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const isZh = i18n.language === 'zh';

  const handleChange = (value: boolean) => {
    void setLanguage(value ? 'zh' : 'en');
  };

  return <Switch value={isZh} onChange={handleChange} label={['中', 'EN']} size="small" />;
}

export default LanguageSwitcher;
