import './index.less';

import { useState, useEffect } from 'react';
import { getBuildLogsWithFetch } from '@/apis/build/get-build-logs';
import { getBuildStatusWithFetch, type GetBuildStatusRes } from '@/apis/build/get-build-status';
import { getBuildStageWithFetch, type GetBuildStageRes } from '@/apis/build/get-build-stage';
import { createHeaders } from '@/request';
import { Collapse, Steps, Loading } from 'tdesign-react';
import { showError } from '@/helpers/showError';
import { useApp } from '@/contexts/AppContext';
import { useTranslation } from 'react-i18next';

const { Panel } = Collapse;
const { StepItem } = Steps;

interface BuildStatusProps {
  repoPath: string | null;
}

const BuildStatus: React.FC<BuildStatusProps> = ({ repoPath }) => {
  const { t } = useTranslation();
  const { cnbToken: token } = useApp();
  const [buildStatus, setBuildStatus] = useState<GetBuildStatusRes | null>(null);
  const [stageDetails, setStageDetails] = useState<Record<string, GetBuildStageRes>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!repoPath || !token) return;

    let cancelled = false;
    setLoading(true);

    void (async () => {
      try {
        for await (const { buildStatus, stageDetails } of fetchLatestBuild(repoPath, token)) {
          if (cancelled) return;
          setBuildStatus(buildStatus);
          setStageDetails(stageDetails);
          setLoading(false);
        }
      } catch (err) {
        if (cancelled) return;
        console.error(err);
        showError(err);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [repoPath, token]);

  if (!repoPath || !token) return null;

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Loading />
      </div>
    );
  }

  if (!buildStatus) {
    return (
      <div style={{ padding: 24, color: 'var(--td-text-color-placeholder)', textAlign: 'center' }}>
        {t('buildStatus.noBuilds')}
      </div>
    );
  }

  return (
    <div>
      {Object.entries(buildStatus.pipelinesStatus ?? {}).map(([pipelineKey, pipeline]) => (
        <Collapse
          key={pipelineKey}
          defaultValue={(pipeline.stages ?? []).map((s) => s.id).filter((id): id is string => id != null)}
          style={{ textAlign: 'left', borderTop: 0, borderLeft: 0 }}
        >
          {(pipeline.stages ?? []).map((stage) => {
            const stageDetail = stageDetails[`${pipelineKey}-${stage.id}`];
            const headerText = stageDetail?.name || stage.id;

            return (
              <Panel key={stage.id} header={headerText} value={stage.id ?? ''} style={{ borderLeft: 0 }}>
                <Steps layout="vertical" current={1} readOnly>
                  <StepItem
                    title={t('buildStatus.stepStatus')}
                    content={stage.status}
                    status={
                      stage.status === 'error'
                        ? 'error'
                        : ['success', 'cancel', 'skipped'].includes(stage.status ?? '')
                          ? 'finish'
                          : ['pending', 'start'].includes(stage.status ?? '')
                            ? 'process'
                            : undefined
                    }
                  />
                  <StepItem
                    title={t('buildStatus.stepContent')}
                    content={
                      <>
                        {stageDetail?.content?.map((line, i) => (
                          <div key={i}>{line}</div>
                        ))}
                      </>
                    }
                  />
                </Steps>
              </Panel>
            );
          })}
        </Collapse>
      ))}
    </div>
  );
};

export default BuildStatus;

type StageInfo = { id: string };

async function* fetchLatestBuild(
  repoPath: string,
  token: string
): AsyncGenerator<{ buildStatus: GetBuildStatusRes; stageDetails: Record<string, GetBuildStageRes> }> {
  const reqHeaders = createHeaders(token);
  const { result, error, headers } = await getBuildLogsWithFetch({ repo: repoPath, page: 1, page_size: 1 }, reqHeaders);
  if (error) throw error;
  if (result === null) throw new Error(`build list is null, ${headers?.['x-trace-id']}`);
  if (!Array.isArray(result.data) || result.data.length === 0)
    throw new Error(`build list is empty, ${headers?.['x-trace-id']}`);
  const latestLog = result.data?.[0];
  if (!latestLog?.sn) return;

  const {
    result: statusResult,
    error: statusError,
    headers: statusHeaders
  } = await getBuildStatusWithFetch({ repo: repoPath, sn: latestLog.sn }, reqHeaders);
  if (statusError) throw statusError;
  if (statusResult === null) throw new Error(`build status is null, ${statusHeaders?.['x-trace-id']}`);

  yield { buildStatus: statusResult, stageDetails: {} };

  const details: Record<string, GetBuildStageRes> = {};
  for (const [pipelineId, pipeline] of Object.entries(statusResult.pipelinesStatus ?? {})) {
    const stages = pipeline.stages ?? [];
    const stagePromises = stages.map((stage) =>
      fetchStage(repoPath, latestLog.sn!, pipelineId, stage as StageInfo, reqHeaders)
    );
    const results = await Promise.allSettled(stagePromises);
    results.forEach((res, index) => {
      const key = `${pipelineId}-${stages[index].id!}`;
      details[key] = res.status === 'fulfilled' ? res.value.stageLog : ({} as GetBuildStageRes);
    });
  }

  yield { buildStatus: statusResult, stageDetails: details };
}

async function fetchStage(
  repo: string,
  sn: string,
  pipelineId: string,
  stage: StageInfo,
  reqHeaders: Record<string, string>
) {
  const { result, error, headers } = await getBuildStageWithFetch(
    { repo, sn, pipelineId, stageId: stage.id },
    reqHeaders
  );
  if (error) throw error;
  if (result === null) throw new Error(`build stage is null, ${headers?.['x-trace-id']}`);
  return { stageId: stage.id, stageLog: result };
}
