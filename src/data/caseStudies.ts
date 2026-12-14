// 상세 문구·실험 기록·이미지·표를 이 파일에서 관리합니다.
export type CaseSource = { title: string; url: string }
export type CaseDecision = {
  title: string
  basis: 'experiment' | 'design'
  situation: string
  approach: string
  reason: string
  expectation: string
  outcome: string
  implementation: string[]
  source: CaseSource
  figure?: string
}
export type CaseFigure = {
  id: string
  title: string
  caption: string
  source: CaseSource
} & (
  | { kind: 'image'; image: string; alt: string; presentation?: 'diagram' | 'document' | 'frame' }
  | { kind: 'table'; columns: string[]; rows: string[][]; note: string }
)
export type CaseStudy = {
  verification: string
  architectureIntro: string
  cardLine: string
  lede: string
  ownershipNote: string
  problem: string
  result: string
  decisions: CaseDecision[]
  flow: { title: string; detail: string }[]
  figures: CaseFigure[]
  overviewFigure?: string
  followUp?: { title: string; description: string }
  limitations: string[]
  reflection: string
  scopeNote?: string
  resources: CaseSource[]
}

export const caseStudies: Record<string, CaseStudy> = {
  "legislation-summary": {
    "cardLine": "공문과 첨부자료를 법령안별로 묶어 제출기한과 개정 취지를 한 표에 정리했습니다.",
    "lede": "공문 한 건에 개정안이 두 개라면 회신 기한은 같아도 검토할 내용은 다릅니다. 공통 정보는 공문에서 가져오고, 개정 이유와 주요 변경 사항은 법령안마다 따로 요약했습니다.",
    "ownershipNote": "의견조회 공문과 첨부자료를 법령안별로 정리하고, 제출기한·개정 취지·관련 부서를 한 표에서 검토할 수 있는 문서 처리 흐름을 다뤘습니다.",
    "problem": "하루 50~60건씩 들어오는 의견조회에서 필요한 정보는 여러 파일에 흩어져 있었습니다. 담당자는 공문에서 회신 기한을 찾고 의안원문에서 개정 취지를 읽은 뒤, 같은 안건의 정보를 한글 표 한 행에 옮겼습니다. 한 묶음에 개정안이 여럿이면 공통 기한과 각 법령의 변경 사항을 구분해야 했습니다.",
    "result": "법무부 입법예고 2건을 개정안별 두 행으로 정리하고 같은 소관부처와 제출기한을 연결했습니다. 담당자는 각 행의 요약을 원문과 대조해 회신 대상을 정할 수 있습니다.",
    "verification": "직제 조문의 인용을 처리하는 기능은 XML 회귀 테스트 15건을 통과했습니다. 이 검증은 숫자가 붙은 부서명, 인용 범위, 삭제된 호, 순환 참조 등을 대상으로 했습니다. 실제 문서의 요약 정확도는 중간보고 당시 현업부서가 검토 중이었습니다.",
    "architectureIntro": "하루 50~60건씩 들어오는 의견조회에서 필요한 정보는 여러 파일에 흩어져 있었습니다. 담당자는 공문에서 회신 기한을 찾고 의안원문에서 개정 취지를 읽은 뒤, 같은 안건의 정보를 한글 표 한 행에 옮겼습니다. 한 묶음에 개정안이 여럿이면 공통 기한과 각 법령의 변경 사항을 구분해야 했습니다.",
    "decisions": [
      {
        "title": "공문과 의안원문의 역할",
        "figure": "summary-progress",
        "basis": "design",
        "situation": "공문 한 장만 읽으면 무엇이 바뀌는지 알기 어렵고, 개정안 원문만 읽으면 의견 제출기한을 놓칠 수 있습니다.",
        "reason": "필드마다 근거가 있는 문서가 다르므로, 기한 추출과 개정 내용 요약을 분리해야 합니다.",
        "approach": "ZIP을 풀어 읽을 수 있는 본문을 모으고 공문에서 기한·부처를 추출합니다. LLM은 의안원문을 바탕으로 법령명과 주요 변경 사항을 정리합니다.",
        "outcome": "스캔·암호화 등으로 읽지 못한 자료는 확인사항에 표시합니다.",
        "expectation": "필드마다 근거가 있는 문서가 다르므로, 기한 추출과 개정 내용 요약을 분리해야 합니다.",
        "implementation": [
          "소관부처는 국가법령정보 API로 대조하고 여러 법령안의 결과를 하나의 엑셀로 내보냅니다."
        ],
        "source": {
          "title": "처리 흐름 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/law-summary/lawtool.py"
        }
      },
      {
        "title": "직제의 인용 범위와 예외",
        "basis": "design",
        "situation": "담당 업무가 다른 조문의 여러 호를 인용하면 상위 문장만으로 소관 범위를 파악하기 어렵습니다.",
        "reason": "추천의 근거가 되는 사무 범위는 인용된 조문과 적용 예외를 함께 읽어야 정해집니다.",
        "approach": "동일 법령의 조·항·호 참조를 따라가며 여러 구간을 펼치고 삭제된 호를 제외합니다. 적용 범위와 예외 문구를 인용 출처와 함께 보존합니다.",
        "outcome": "인용 대상이 없거나 순환하면 오류 이유를 표시해 담당자가 확인하도록 합니다.",
        "expectation": "추천의 근거가 되는 사무 범위는 인용된 조문과 적용 예외를 함께 읽어야 정해집니다.",
        "implementation": [
          "숫자가 붙은 부서명도 인식하고, 근거를 확인한 부서만 결과표의 비고에 표시합니다."
        ],
        "source": {
          "title": "처리 흐름 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/law-summary/lawtool.py"
        }
      }
    ],
    "flow": [
      {
        "title": "자료 묶음 읽기",
        "detail": "ZIP · 공문 · 의안원문"
      },
      {
        "title": "항목별 추출·요약",
        "detail": "제출기한 · 소관부처 · 개정 이유"
      },
      {
        "title": "담당 부서 추천",
        "detail": "직제 조문과 업무 범위 대조"
      },
      {
        "title": "담당자 검토용 엑셀",
        "detail": "담당자가 원문과 대조해 확정"
      }
    ],
    "overviewFigure": "summary-result",
    "figures": [
      {
        "id": "summary-result",
        "kind": "image",
        "image": "assets/mois/summary-result.png",
        "title": "의견조회 요약 결과",
        "alt": "의견조회 요약 결과 화면. 빈 검토 양식 한 개를 제외하고 법령안 한 건의 요약을 완료했습니다. 미리보기에서 내용을 확인한 뒤 엑셀로 내려받을 수 있습니다.",
        "caption": "빈 검토 양식 한 개를 제외하고 법령안 한 건의 요약을 완료했습니다. 미리보기에서 내용을 확인한 뒤 엑셀로 내려받을 수 있습니다. (중간보고 16쪽)",
        "source": {
          "title": "화면 HTML",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/law-summary/templates/index.html"
        }
      },
      {
        "id": "summary-progress",
        "kind": "image",
        "image": "assets/mois/summary-progress.png",
        "title": "첨부자료 분석 진행 상황",
        "alt": "첨부자료 분석 진행 상황 화면. 처리 중인 공문과 첨부파일, 경과 시간과 완료 건수를 표시합니다.",
        "caption": "처리 중인 공문과 첨부파일, 경과 시간과 완료 건수를 표시합니다. (중간보고 16쪽)",
        "source": {
          "title": "화면 HTML",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/law-summary/templates/index.html"
        }
      },
      {
        "id": "demo",
        "kind": "table",
        "title": "법무부 입법예고 2건의 요약 결과",
        "columns": [
          "개정안",
          "제안이유·주요내용 요약",
          "의견 제출기한"
        ],
        "rows": [
          [
            "형의 집행 및 수용자의 처우에 관한 법률 시행규칙",
            "수용자 의류 품목 정비 및 자녀 양육환경 조사·지원 절차 신설",
            "2026. 7. 27."
          ],
          [
            "교도관직무규칙",
            "교도관의 예절과 준수 의무 명시",
            "2026. 7. 27."
          ]
        ],
        "note": "중간보고 14쪽의 시연 결과를 줄여 옮겼습니다.",
        "caption": "관련 처리 방식은 공개 구현 안내에서 확인할 수 있습니다.",
        "source": {
          "title": "공개 구현 안내",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/law-summary/README.md"
        }
      }
    ],
    "limitations": [],
    "reflection": "추천 부서가 비어 있을 때도 이유를 구분해야 합니다. 직제상 관련 업무가 없는 경우에는 ‘없음’을 표시하고, 인용한 조문을 읽지 못한 경우에는 확인할 항목을 남겼습니다.",
    "resources": [
      {
        "title": "공개 구현 안내",
        "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/law-summary/README.md"
      }
    ]
  },
  "regulatory-review": {
    "cardLine": "현행 조문과 개정안을 비교해 새로 생긴 의무와 심사 근거를 표시했습니다.",
    "lede": "규제를 담은 조문도 이번 개정에서는 표현만 바뀔 수 있습니다. BERT로 조문 자체의 규제 확률을 계산하고, LLM으로 바뀐 문구가 권리나 의무에 미치는 영향을 검토했습니다.",
    "ownershipNote": "신구조문의 변경 부분을 추출하고, 분류 확률과 행정규제 판단기준을 연결해 검토 의견의 근거를 보여주는 인턴 과제에 참여했습니다.",
    "problem": "규제 조문이 들어 있는 개정안이라도 이번에 바뀐 부분이 규제를 신설하거나 강화했는지는 별도 검토가 필요합니다. 실무자는 신구조문대비표의 차이를 읽고, 행정규제 판단기준의 해당 항목을 찾아 검토란에 이유를 적었습니다.",
    "result": "근로기준법 시연에서 문구가 동일한 조문과 구제신청 기한이 짧아진 가상 개정안을 구별했습니다. 변경 위치와 검토 의견을 같은 화면에 두어 담당자가 근거를 따라갈 수 있게 했습니다.",
    "verification": "평가에 사용한 전체 조문의 69.7%인 21,930건을 자동 확정했고, 확정 건의 정확도는 94.2%였습니다. 아래 경계 분석은 규제 확률 5~20% 표본만을 대상으로 했습니다. 규제 누락률은 실제 규제 41건을, 추가 검토 비율은 비규제 259건을 기준으로 계산했습니다.",
    "architectureIntro": "규제 조문이 들어 있는 개정안이라도 이번에 바뀐 부분이 규제를 신설하거나 강화했는지는 별도 검토가 필요합니다. 실무자는 신구조문대비표의 차이를 읽고, 행정규제 판단기준의 해당 항목을 찾아 검토란에 이유를 적었습니다.",
    "decisions": [
      {
        "title": "조문과 변경 문구의 차이",
        "basis": "design",
        "situation": "규제를 다루는 조문도 현행과 개정안이 같으면 이번 개정으로 생긴 의무는 없습니다.",
        "reason": "조문 전체의 주제만으로 심사 대상을 정하면 문구가 그대로인 경우와 실제 권리가 달라진 경우를 구별하기 어렵습니다.",
        "approach": "신구조문대비표에서 현행과 개정안을 짝짓고, 동일하면 검토를 생략합니다. 달라진 경우에는 수정 문구를 찾아 의무 신설·강화나 완화 여부를 검토합니다.",
        "outcome": "해고사유 서면통지 조문은 변경 없음으로 처리하고, 구제신청 기한 변경에는 별도 의견을 표시했습니다.",
        "expectation": "조문 전체의 주제만으로 심사 대상을 정하면 문구가 그대로인 경우와 실제 권리가 달라진 경우를 구별하기 어렵습니다.",
        "implementation": [
          "검토 화면에 원문 두 개, 변경 부분, 최종 의견과 근거 항목을 함께 보여줍니다."
        ],
        "source": {
          "title": "처리 흐름 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/patches/two_agent_workflow.py"
        }
      },
      {
        "title": "분류 확률과 판단 근거",
        "figure": "review-trace",
        "basis": "design",
        "situation": "분류모델은 조문의 규제 확률을 주지만 어느 기준이 적용되는지 설명하기 어렵습니다. LLM의 해석과 확률이 엇갈리는 사례도 있습니다.",
        "reason": "담당자는 결론뿐 아니라 어느 근거로 결론을 냈는지, 어느 사례를 직접 봐야 하는지 알아야 합니다.",
        "approach": "분류 확률과 LLM이 제시한 판단기준을 결합합니다. 조문 자체의 규제 여부가 불확실한 구간에서는 검토 필요 상태를 유지하고 개정의 방향도 따로 제시합니다.",
        "outcome": "검토자는 조문별 확률과 근거 항목·인용 문장을 확인하고 보류 건을 다시 판단할 수 있습니다.",
        "expectation": "담당자는 결론뿐 아니라 어느 근거로 결론을 냈는지, 어느 사례를 직접 봐야 하는지 알아야 합니다.",
        "implementation": [
          "판단 과정과 기준 항목 번호를 표시하고 파일별 검토 결과를 엑셀에 저장합니다."
        ],
        "source": {
          "title": "처리 흐름 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/patches/two_agent_workflow.py"
        }
      }
    ],
    "flow": [
      {
        "title": "신구조문 비교",
        "detail": "HWPX · XLSX 또는 직접 입력"
      },
      {
        "title": "분류 확률 산출",
        "detail": "현행 규제조문 학습 모델"
      },
      {
        "title": "변경 방향과 근거 대조",
        "detail": "행정규제 판단기준 · LLM"
      },
      {
        "title": "심사 의견 및 보류 사유",
        "detail": "담당자가 원문과 대조해 확정"
      }
    ],
    "overviewFigure": "review-result",
    "figures": [
      {
        "id": "review-result",
        "kind": "image",
        "image": "assets/mois/review-result.png",
        "title": "현행 조문과 가상 개정안 비교",
        "alt": "현행 조문과 가상 개정안 비교 화면. 구제신청 기한이 3개월에서 1개월로 바뀐 부분과 심사 의견, 담당자가 확인할 판단기준을 한 화면에 표시합니다.",
        "caption": "구제신청 기한이 3개월에서 1개월로 바뀐 부분과 심사 의견, 담당자가 확인할 판단기준을 한 화면에 표시합니다. (중간보고 34쪽)",
        "source": {
          "title": "판단 과정 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/patches/two_agent_workflow.py"
        }
      },
      {
        "id": "review-trace",
        "kind": "image",
        "image": "assets/mois/review-trace.png",
        "title": "조문별 판단 경로",
        "alt": "조문별 판단 경로 화면. 시연 조문의 분류 확률은 14%였습니다. 화면에서 변경 방향과 AI 심사 의견이 최종 결과에 반영된 경로를 따라갈 수 있습니다.",
        "caption": "시연 조문의 분류 확률은 14%였습니다. 화면에서 변경 방향과 AI 심사 의견이 최종 결과에 반영된 경로를 따라갈 수 있습니다. (중간보고 36쪽)",
        "source": {
          "title": "판단 과정 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/patches/two_agent_workflow.py"
        }
      },
      {
        "id": "demo",
        "kind": "table",
        "title": "같은 대비표에서 갈라진 두 검토 결과",
        "columns": [
          "시연 조문",
          "변경 부분",
          "도우미의 검토 의견"
        ],
        "rows": [
          [
            "제27조 제1항 · 해고사유 서면통지",
            "현행과 동일",
            "변경 없음 · 비대상"
          ],
          [
            "제28조 제2항 · 구제신청",
            "신청 기한 3개월 → 1개월",
            "권리 행사 기간 단축 · 대상 의견, 사람 판단 필요"
          ]
        ],
        "note": "중간보고 37쪽의 가상 개정 시연입니다.",
        "caption": "관련 처리 방식은 공개 구현 안내에서 확인할 수 있습니다.",
        "source": {
          "title": "공개 구현 안내",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/README.md"
        }
      },
      {
        "id": "review-boundary",
        "kind": "table",
        "title": "규제 확률 5~20% 구간에서 확인한 두 오류",
        "columns": [
          "검토 결과",
          "해당 건수 / 기준 표본",
          "비율"
        ],
        "rows": [
          [
            "실제 규제가 검토 없이 통과",
            "8 / 실제 규제 41건",
            "19.5%"
          ],
          [
            "비규제가 담당자 검토로 이관",
            "124 / 실제 비규제 259건",
            "47.9%"
          ]
        ],
        "note": "카카오뱅크 포트폴리오 11쪽의 평가 기록. 자동 확정 정확도와는 평가 대상이 다릅니다.",
        "caption": "누락 위험과 담당자 재검토 부담을 함께 살펴보기 위해 실제 규제 여부에 따라 구분했습니다.",
        "source": {
          "title": "공개 구현 안내",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/README.md"
        }
      }
    ],
    "limitations": [],
    "reflection": "승강기 안전기준 개정안의 규제 확률은 44%였습니다. 침수 감지장치 설치 의무가 새로 생긴 문구를 판단기준과 대조해 심사 대상 의견을 냈습니다.",
    "resources": [
      {
        "title": "공개 구현 안내",
        "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/README.md"
      }
    ]
  },
  "local-law-lookup": {
    "cardLine": "등록규제 목록에서 법령과 조례의 현행 본문을 찾아 채우고, 확인이 필요한 인용을 표시했습니다.",
    "lede": "‘제34조 5’라는 표기는 제34조 제5항과 제34조의5로 읽힐 수 있습니다. 두 조문의 실제 내용을 규제명과 대조해 해당 행에 들어갈 본문을 찾았습니다.",
    "ownershipNote": "등록규제 목록의 인용 표기를 정리하고, 공식 출처에서 찾은 조문과 검토가 필요한 행을 기존 엑셀에 반영하는 과제에 참여했습니다.",
    "problem": "정비 대상 등록규제 11,844건의 목록에는 법령과 조례 이름, 조항 번호가 있었지만 본문 칸은 비어 있었습니다. 담당자는 각 행마다 상위법과 자치법규를 따로 검색해야 했고, 똑같은 숫자 표기도 항 번호인지 가지조문인지에 따라 전혀 다른 본문을 가리킬 수 있었습니다.",
    "result": "시연 목록의 상위법과 조례 본문을 기존 엑셀 양식에 채웠습니다. 원문을 확인한 조항은 보존하고, 조회가 어려운 조항에는 짧은 사유와 검토 표시를 남겼습니다.",
    "verification": "중간보고의 입력·출력 비교에서는 공동주택관리법, 동두천시 공동주택관리 조례, 포천시 도시계획 조례의 조회 결과를 확인할 수 있습니다. 11,844건은 전체 정비 대상의 규모이며 중간보고에는 전체 목록의 처리 완료 건수가 제시되지 않았습니다.",
    "architectureIntro": "정비 대상 등록규제 11,844건의 목록에는 법령과 조례 이름, 조항 번호가 있었지만 본문 칸은 비어 있었습니다. 담당자는 각 행마다 상위법과 자치법규를 따로 검색해야 했고, 똑같은 숫자 표기도 항 번호인지 가지조문인지에 따라 전혀 다른 본문을 가리킬 수 있었습니다.",
    "decisions": [
      {
        "title": "항과 가지조문의 구분",
        "basis": "design",
        "situation": "‘제34조 5’는 제34조 제5항일 수도 있고 제34조의5일 수도 있습니다. 공백을 고치는 것만으로는 원문을 결정할 수 없습니다.",
        "reason": "두 해석 모두 존재할 수 있어 규제명과 각 후보의 본문을 함께 비교해야 합니다.",
        "approach": "명시적인 인용은 그대로 조회합니다. 항·가지조문이 모호하면 두 후보의 본문을 확보해 규제명, 입력 법령, 해당 행의 자치법규 문맥과 함께 비교합니다.",
        "outcome": "후보가 누락되거나 근거가 부족한 경우에는 자동 확정을 중단하고 검토 사유를 기록합니다.",
        "expectation": "두 해석 모두 존재할 수 있어 규제명과 각 후보의 본문을 함께 비교해야 합니다.",
        "implementation": [
          "비교 결과를 재사용할 때도 모델, 원문, 행 문맥을 구별합니다."
        ],
        "source": {
          "title": "처리 흐름 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawgo/pipeline_core.py"
        }
      },
      {
        "title": "현행 명칭과 관할 확인",
        "basis": "design",
        "situation": "이름이 비슷한 다른 지자체의 조례나 옛 법령이 검색될 수 있습니다. 본문처럼 보이는 응답에 제목이나 이미지만 들어 있는 경우도 있습니다.",
        "reason": "검토자에게 필요한 것은 해당 지자체에서 효력이 있는 특정 조항의 본문입니다.",
        "approach": "국가법령정보센터에서 현행 명칭을 대조하고, 자치법규가 확정되지 않으면 ELIS에서 지역·명칭·종류를 확인합니다. 본문을 확보한 조항만 결과 열에 반영합니다.",
        "outcome": "한 행에 여러 인용이 있어도 확인된 본문은 유지하고, 나머지에는 미조회 이유를 표시합니다.",
        "expectation": "검토자에게 필요한 것은 해당 지자체에서 효력이 있는 특정 조항의 본문입니다.",
        "implementation": [
          "중단 시 완료된 행까지 엑셀로 받을 수 있고 이어서 실행하면 남은 행을 처리합니다."
        ],
        "source": {
          "title": "처리 흐름 코드",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawgo/pipeline_core.py"
        }
      }
    ],
    "flow": [
      {
        "title": "인용 구조 해석",
        "detail": "지자체 · 법령명 · 조항 번호"
      },
      {
        "title": "현행 조문 조회",
        "detail": "국가법령정보센터 · ELIS"
      },
      {
        "title": "후보 본문 검증",
        "detail": "규제명 · 행 문맥과 대조"
      },
      {
        "title": "본문과 검토 사유를 담은 엑셀",
        "detail": "담당자가 원문과 대조해 확정"
      }
    ],
    "overviewFigure": "lookup-progress",
    "figures": [
      {
        "id": "lookup-progress",
        "kind": "image",
        "image": "assets/mois/lookup-progress.png",
        "title": "현행 조문 일괄 조회",
        "alt": "현행 조문 일괄 조회 화면. 시연 목록 29건 중 7건을 처리한 시점입니다. 현재 조회 중인 행과 예상 남은 시간을 함께 보여줍니다.",
        "caption": "시연 목록 29건 중 7건을 처리한 시점입니다. 현재 조회 중인 행과 예상 남은 시간을 함께 보여줍니다. (중간보고 50쪽)",
        "source": {
          "title": "화면 HTML",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawgo/web/templates/index.html"
        }
      },
      {
        "id": "lookup-result",
        "kind": "image",
        "image": "assets/mois/lookup-result.png",
        "title": "정비한 엑셀 내려받기",
        "alt": "정비한 엑셀 내려받기 화면. 시연 목록 29건의 처리가 끝난 화면입니다. 법령별 본문과 수정사항을 원래 양식에 반영한 파일을 내려받습니다.",
        "caption": "시연 목록 29건의 처리가 끝난 화면입니다. 법령별 본문과 수정사항을 원래 양식에 반영한 파일을 내려받습니다. (중간보고 50쪽)",
        "source": {
          "title": "화면 HTML",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawgo/web/templates/index.html"
        }
      },
      {
        "id": "demo",
        "kind": "table",
        "title": "등록규제 목록의 인용과 조회 결과",
        "columns": [
          "입력 인용",
          "확인한 조항",
          "본문에서 확인한 내용"
        ],
        "rows": [
          [
            "공동주택관리법 제93조",
            "제93조",
            "공동주택관리에 관한 감독"
          ],
          [
            "동두천시 공동주택관리 조례 제25조 1",
            "제25조 제1항",
            "공동주택 입주자 등의 감사 요청"
          ],
          [
            "포천시 도시계획 조례 17조",
            "제17조",
            "허가를 받지 않아도 되는 경미한 행위"
          ]
        ],
        "note": "중간보고 48쪽의 실행 사례를 바탕으로 조문 주제를 요약했습니다.",
        "caption": "관련 처리 방식은 공개 구현 안내에서 확인할 수 있습니다.",
        "source": {
          "title": "공개 구현 안내",
          "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawgo/README.md"
        }
      }
    ],
    "limitations": [],
    "reflection": "여러 조항이 한 행에 섞여 있어도 확인된 본문은 유지했습니다. 담당자는 미조회 사유를 보고 남은 조항만 다시 확인할 수 있습니다.",
    "resources": [
      {
        "title": "공개 구현 안내",
        "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawgo/README.md"
      }
    ]
  },
  "inha-world-model": {
    "cardLine": "관절 명령에 따라 로봇이 움직이는 영상을 생성했습니다. 216개 영상을 57.9분에 생성해 한 시간의 추론 제한을 맞췄습니다.",
    "lede": "로봇의 첫 화면과 16단계 관절 명령을 받아 이후 움직임을 16프레임으로 생성했습니다. 한 시간 안에 영상 216개를 만들어야 해, 영상 품질과 전체 생성 시간을 함께 비교했습니다.",
    "ownershipNote": "3인 팀의 팀장으로 관절 명령에 따라 영상을 생성하는 모델의 학습·추론과 재현 환경 구성을 담당했습니다.",
    "problem": "사전학습 모델이 받는 관절 명령의 형식이 대회에서 사용하는 로봇과 달랐습니다. 또한 16GB GPU에서 학습해야 했고, 대회 기준 장비에서 학습 4일·216개 영상 추론 1시간이라는 제한을 충족해야 했습니다. 입력 구조를 맞추는 작업과 학습·추론 비용을 줄이는 작업을 함께 진행했습니다.",
    "result": "2026 인하 인공지능 챌린지에서 우수상을 받았습니다. 최종 Public 점수는 0.187244, Private 점수는 0.21395입니다. 두 점수 모두 낮을수록 좋습니다.",
    "decisions": [
      {
        "title": "로봇 명령 형식과 LoRA 학습",
        "basis": "design",
        "situation": "사전학습 모델의 액션 임베더는 7축 입력을 받지만 SO-100 로봇은 6축을 사용합니다. 영상 VAE는 시간축을 4배 압축하기 때문에, 16개의 관절 명령을 그대로 넣으면 영상의 4개 잠재 시점과 맞지 않습니다.",
        "approach": "첫 액션 레이어를 6축 입력에 맞게 다시 초기화하고, 연속된 네 명령을 묶어 16×6 입력을 4×24로 재배열했습니다. Cosmos-Predict2.5-2B의 기존 가중치는 고정하고 액션 임베더와 LoRA만 학습했습니다. VAE 잠재값은 미리 계산해 학습 중 같은 영상을 반복 인코딩하지 않도록 했습니다.",
        "expectation": "연속된 네 명령을 각 잠재 시점에 전달해 동작 순서를 반영하고, 전체 모델 학습에 필요한 메모리를 줄이고자 했습니다.",
        "outcome": "학습 대상을 113.4M 파라미터로 구성해 16GB GPU에서 학습했습니다. 이 입력 구조와 LoRA를 최종 제출 모델에 사용했습니다.",
        "implementation": [
          "첫 액션 레이어를 재초기화하고 두 번째 레이어의 가중치는 재사용",
          "Attention·MLP에 LoRA rank 32 적용",
          "VAE 잠재값 104,828개 사전 계산",
          "관절 명령의 시간 순서를 유지하며 16×6을 4×24로 재배열"
        ],
        "source": {
          "title": "최종 학습·추론 구성",
          "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/SOLUTION.md"
        },
        "reason": "관절 명령의 순서를 영상의 움직임에 반영하려면 두 입력의 시간 단위부터 맞춰야 했습니다. 또한 16GB GPU에서 학습해야 했기 때문에 전체 모델의 가중치를 바꾸는 대신, 사전학습된 영상 표현은 유지하면서 로봇 명령을 반영하는 부분을 학습 대상으로 정했습니다."
      },
      {
        "title": "체크포인트별 성능 비교",
        "basis": "experiment",
        "situation": "학습 중 샘플을 입력한 횟수인 샘플 노출을 95,500회에서 115,500회로 늘렸지만 Public 점수는 0.187244에서 0.216628로 나빠졌습니다. 이 실험에서는 목적함수, 샘플러, 조건 표현, 추론 설정을 그대로 유지했습니다.",
        "approach": "학습을 연장한 체크포인트를 제외하고 95,500회 시점의 모델로 되돌렸습니다. 학습량만 바꾼 실험과 샘플링 방식을 바꾼 실험은 따로 기록했습니다. 균등 샘플링도 개선으로 이어지지 않아 최종 설정에서 제외했습니다.",
        "expectation": "추가 학습의 효과를 다른 변경과 분리하고, 검증 손실 감소만으로 최종 모델을 선택하지 않으려 했습니다.",
        "outcome": "최종 모델은 샘플 노출 95,500회 시점의 체크포인트로 확정했습니다. 학습량과 샘플링 방식의 영향을 구분할 수 있도록 비교 조건과 결과를 실험 기록에 남겼습니다.",
        "implementation": [
          "체크포인트마다 같은 추론 설정으로 비교",
          "학습량 변경과 샘플링 변경을 별도 실험으로 기록",
          "Public 점수가 나빠진 체크포인트는 제외"
        ],
        "source": {
          "title": "실험 기록",
          "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/docs/EXPERIMENTS.md"
        },
        "figure": "training",
        "reason": "학습량과 샘플링 방식을 동시에 바꾸면 점수가 달라진 이유를 구분하기 어렵습니다. 다른 조건을 유지한 비교에서 추가 학습의 결과가 더 나빴기 때문에, 학습을 오래 했다는 이유만으로 새 체크포인트를 채택하지 않았습니다."
      },
      {
        "title": "영상 후보 선택 실험",
        "basis": "experiment",
        "situation": "영상을 두 개 생성한 뒤 자체 액션 판독기로 하나를 고르는 Best-of-N을 실험했습니다. 검증 데이터에서는 가능성이 있었지만 제출 점수는 0.1925에서 0.212616으로 나빠졌습니다. 자체 시각 지표가 매긴 모델 순위도 공식 평가 결과와 달랐습니다.",
        "approach": "Best-of-N과 자체 판독기를 최종 추론에서 제거했습니다. 공식 점수가 확인된 설정들을 자체 지표로도 평가해 순위가 일치하는지 대조했습니다.",
        "expectation": "검증 데이터에 유리했던 기준이 제출 데이터에서도 통하는지 확인하고, 잘못된 지표에 맞춘 추가 실험을 줄이려 했습니다.",
        "outcome": "최종 추론에는 후보 선택 없이 단일 시드를 사용했습니다. 후보 선택 단계의 실패는 생성 모델을 학습한 효과와 구분해 기록했습니다.",
        "implementation": [
          "영상 두 개를 생성한 뒤 자체 판독기로 선택",
          "공식 점수와 자체 지표의 모델 순위 비교",
          "Best-of-N을 제외하고 단일 시드로 추론"
        ],
        "source": {
          "title": "실험 기록",
          "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/docs/EXPERIMENTS.md"
        },
        "reason": "후보를 고르는 기준이 공식 평가와 맞지 않으면 더 많은 영상을 생성해도 좋은 결과를 선택하지 못할 수 있습니다. 실제 제출 점수가 악화됐고 자체 지표도 공식 순위를 재현하지 못했기 때문에, 이 판독기를 최종 모델 선택의 근거로 사용하지 않았습니다."
      },
      {
        "title": "추론 시간과 생성 품질",
        "basis": "experiment",
        "situation": "액션 CFG는 일부 설정에서 점수를 개선했지만, 강도를 높이거나 다른 가이던스와 결합한다고 계속 좋아지지는 않았습니다. 추가 순전파와 샘플링은 실행 시간도 늘렸습니다.",
        "approach": "설정별 점수와 전체 영상 생성 시간을 비교해 오토가이던스 0.6과 30-step FlowUniPC를 선택했습니다. 액션 CFG와 후보 평균은 최종 설정에서 제외했습니다.",
        "expectation": "명령에 따른 움직임을 반영하면서도 216개 영상을 제한 시간 안에 생성할 수 있는 설정을 찾고자 했습니다.",
        "outcome": "20스텝에서 30스텝으로 바꿨을 때 Public 점수가 0.189244에서 0.187244로 낮아졌습니다. 최종 설정으로 로컬에서 216개 영상을 생성하는 데 57.9분이 걸렸습니다.",
        "implementation": [
          "오토가이던스 0.6·FlowUniPC 30스텝",
          "첫 잠재 프레임을 입력 이미지로 고정",
          "단일 시드·yuv420p·6fps"
        ],
        "source": {
          "title": "최종 학습·추론 구성",
          "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/SOLUTION.md"
        },
        "reason": "대회에서는 216개 영상 전체를 제한 시간 안에 생성해야 했기 때문에 영상 한 개의 품질만으로 설정을 정할 수 없었습니다. 오토가이던스 0.6에서 샘플링을 20스텝에서 30스텝으로 늘렸을 때 Public 점수가 개선된 결과를 보고, 계산 시간을 이 설정에 사용하기로 했습니다."
      }
    ],
    "flow": [
      {
        "title": "입력 준비",
        "detail": "초기 이미지와 16×6 관절 명령"
      },
      {
        "title": "시간 단위 맞추기",
        "detail": "VAE 잠재 시점과 4×24 명령 연결"
      },
      {
        "title": "모델 학습",
        "detail": "액션 임베더와 LoRA 학습"
      },
      {
        "title": "영상 생성",
        "detail": "오토가이던스·30스텝 추론"
      }
    ],
    "overviewFigure": "architecture",
    "figures": [
      {
        "id": "architecture",
        "kind": "image",
        "image": "assets/project-previews/inha-world-model-flow.svg",
        "alt": "초기 이미지와 관절 명령이 액션 임베더와 Cosmos LoRA를 거쳐 영상이 되는 구조",
        "presentation": "diagram",
        "title": "입력과 모델 구성",
        "caption": "연속된 네 관절 명령을 하나의 잠재 시점에 맞추고, 첫 프레임을 입력 이미지로 고정했습니다.",
        "source": {
          "title": "최종 학습·추론 구성",
          "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/SOLUTION.md"
        }
      },
      {
        "id": "training",
        "kind": "table",
        "title": "학습량만 바꾼 비교",
        "columns": [
          "샘플 노출",
          "Public 점수",
          "선택"
        ],
        "rows": [
          [
            "95,500회",
            "0.187244",
            "최종 채택"
          ],
          [
            "115,500회",
            "0.216628",
            "제외"
          ]
        ],
        "note": "Public 점수는 낮을수록 좋습니다. 목적함수·샘플러·조건 표현·추론 설정을 유지하고 비교했습니다.",
        "caption": "추가 학습 후 점수가 나빠졌기 때문에 95,500회 시점의 체크포인트를 선택했습니다.",
        "source": {
          "title": "실험 기록",
          "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/docs/EXPERIMENTS.md"
        }
      }
    ],
    "limitations": [
      "데이터 정제·움직임 가중·보조손실을 함께 바꾼 구간은 각 요소의 독립적인 효과를 분리할 수 없습니다.",
      "Public과 Private 점수에 차이가 있어 특정 검증 구간의 개선을 일반화 성능으로 단정하지 않았습니다."
    ],
    "reflection": "추론을 20스텝에서 30스텝으로 늘리자 Public 점수가 0.189244에서 0.187244로 개선됐습니다. 학습 중 샘플 노출 횟수가 95,500회에 도달했을 때 저장한 모델을 선택하고, 추론 시드는 하나로 고정했습니다.",
    "resources": [
      {
        "title": "최종 학습·추론 구성",
        "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/SOLUTION.md"
      },
      {
        "title": "실험 기록",
        "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/main/docs/EXPERIMENTS.md"
      }
    ],
    "architectureIntro": "학습할 때는 초기 이미지와 관절 명령의 시간 단위를 맞춘 뒤 액션 임베더와 LoRA를 조정했습니다. 추론할 때는 학습한 모델에 새로운 이미지와 명령을 넣어 영상을 생성합니다.",
    "verification": "학습량, 후보 선택, 추론 설정을 나누어 비교한 기록을 남겼습니다. 최종 설정으로 로컬에서 216개 영상을 생성하는 데 57.9분이 걸렸습니다. 데이터 정제·움직임 가중치·보조 손실을 함께 바꾼 실험에서는 각 변경의 효과를 따로 확인하지 못했습니다."
  },
  "cj-logistics-3d-box": {
    "cardLine": "CCTV에 보이는 레일을 기준으로 박스 크기를 보정하고, 가려진 박스를 고려해 통과 수량을 추정했습니다.",
    "lede": "카메라의 설치 정보 없이 CCTV 영상만으로 박스 수량과 가로·세로·높이를 추정했습니다. 레일의 실제 폭인 62.3cm를 기준으로 크기를 보정하고, 서로 가려진 박스의 개수는 별도 모델로 추정했습니다.",
    "ownershipNote": "AnyLabeling으로 박스와 레일의 윤곽, 박스의 꼭짓점을 표시했습니다. 이 데이터로 모델을 학습하고 인터넷 연결 없이 실행할 수 있는 ONNX 평가 패키지를 만들었습니다.",
    "problem": "영상별 박스 크기 정답은 있었지만 박스의 윤곽·꼭짓점 라벨은 없었고, 추론은 카메라 파라미터 없이 처리해야 했습니다. 원근 때문에 같은 박스도 화면 위치에 따라 크기가 달라 보였고, 가림 때문에 검출 개수도 실제 통과 개수와 달라질 수 있었습니다. 따라서 학습용 라벨을 직접 만들고 크기 보정과 수량 추정을 각각 설계했습니다.",
    "result": "CJ대한통운 미래기술챌린지에서 최종 4위를 기록했습니다. 분할·꼭짓점 검출·수량 및 크기 추정 모델을 ONNX로 변환해 인터넷 연결이 없는 평가 환경에서 실행했습니다.",
    "decisions": [
      {
        "title": "박스 윤곽과 꼭짓점 라벨링",
        "basis": "design",
        "situation": "영상에 어떤 크기의 박스가 있는지만 알아서는 각 박스의 윤곽과 꼭짓점을 학습시킬 수 없었습니다. 사각형 검출 영역만으로는 가로·세로·높이에 해당하는 변도 구분하기 어려웠습니다.",
        "approach": "AnyLabeling에서 box·rail 두 클래스의 윤곽을 자동으로 생성한 뒤 수동으로 보정했습니다. 꼭짓점은 윗면·밑면, 앞·뒤, 좌·우의 8개 위치로 정하고 보이는 점만 직접 표시했습니다. 검출이 누락된 프레임은 영상을 검수하며 찾아 학습 데이터에 추가했습니다.",
        "expectation": "윤곽으로 레일 경계와 실루엣을, 꼭짓점으로 각 변의 위치를 학습시키려 했습니다. 가려진 점에 임의의 정답 좌표를 넣지 않는 것도 중요했습니다.",
        "outcome": "YOLO11l-seg와 YOLO11l-pose 학습용 라벨을 구축했습니다. 누락된 프레임을 추가한 뒤 모델을 다시 학습했습니다.",
        "implementation": [
          "자동 윤곽 초안을 수동 보정한 뒤 YOLO 형식으로 변환",
          "박스 ID로 polygon과 keypoint 라벨 연결",
          "보이는 점은 visibility=2, 미라벨 점은 0으로 두어 손실 계산에서 제외",
          "라벨링된 꼭짓점이 3개 미만인 박스는 pose 학습 데이터에서 제외"
        ],
        "source": {
          "title": "꼭짓점 라벨 변환 코드",
          "url": "https://github.com/JM-KIMM/CJ-Challenge-CCTV/blob/main/train_src/convert_v2_boxid_bbox.py"
        },
        "reason": "실제 길이를 추정하려면 박스와 레일의 경계, 각 변의 위치가 필요했기 때문에 윤곽과 꼭짓점을 함께 라벨링했습니다. 한 화면에 박스가 여러 개 있으면 라벨이 서로 섞일 수 있어 박스 ID로 연결했고, 가려진 점에 추정 좌표를 정답으로 넣지 않도록 표시 방식을 구분했습니다."
      },
      {
        "title": "레일 보정과 통과 수량 추정",
        "basis": "design",
        "situation": "픽셀을 cm로 바꾸는 비율을 하나로 고정하면 화면 위치에 따른 원근 차이를 반영할 수 없습니다. 또한 가림으로 추적 ID가 끊기거나 먼 박스를 놓치면, ID 개수를 세는 것만으로는 통과한 박스 수를 정확히 구하기 어렵습니다.",
        "approach": "레일 양쪽 경계에 Huber 직선을 맞춰 위치별 길이 환산 비율을 계산했습니다. 크기 추정에는 박스의 실루엣·꼭짓점·시간에 따른 변화를 사용했습니다. 수량은 검출 시계열, 원거리 확대 검출, 정·역방향 추적 통계를 이용해 별도로 회귀했습니다.",
        "expectation": "크기 오차와 개수 오차를 구분하고, 한 프레임에서 보이지 않는 박스를 다른 시점의 관측으로 보완하려 했습니다. 추적 ID 개수만 세는 방식에 의존하지 않으면서, 크기를 추정한 목록의 길이도 실제 통과한 박스 수에 맞추고자 했습니다.",
        "outcome": "31차원 특징을 사용하는 Ridge 수량 모델과 27차원 특징을 사용하는 크기 추정 모델을 구현했습니다. 두 결과를 결합해 박스별 크기 목록을 생성했습니다.",
        "implementation": [
          "Huber 직선 적합으로 loc_scale(x, y) 계산",
          "정·역방향 추적과 원거리 2배 확대 검출",
          "실루엣·8개 꼭짓점·깊이축 보정으로 크기 특징 구성"
        ],
        "source": {
          "title": "측정 알고리즘",
          "url": "https://github.com/JM-KIMM/CJ-Challenge-CCTV"
        },
        "figure": "calibration",
        "reason": "레일의 실제 폭은 62.3cm로 알려져 있었기 때문에 측정 위치의 레일 폭을 기준으로 픽셀을 실제 길이로 환산했습니다. 크기 추정에는 물체의 형태가 필요하고 수량 추정에는 시간에 따른 관측이 중요하므로, 두 문제를 별도 모델로 처리한 뒤 결과를 합치기로 했습니다."
      },
      {
        "title": "학습과 제출 환경의 일치",
        "basis": "design",
        "situation": "여러 모델을 연결하는 구조에서는 학습 코드와 제출 코드의 특징 계산이 달라질 수 있습니다. 같은 측정값도 전처리나 변환 방식이 다르면 예측 결과가 달라지기 때문에, 모델 성능뿐 아니라 계산 과정의 일치 여부도 확인해야 했습니다.",
        "approach": "학습 스크립트가 main.py의 특징 계산 함수를 불러오도록 구성했습니다. 수량·크기 회귀 모델을 GroupKFold로 검증하고, 원본 모델과 ONNX 모델의 출력을 비교했습니다.",
        "expectation": "학습–추론 불일치를 줄이고 제출 환경에서도 검증한 계산 과정을 유지하려 했습니다.",
        "outcome": "공개 재현 문서에 교차검증과 ONNX 출력 비교를 통과한 기록을 남겼습니다. 최종 제출 코드는 외부 다운로드 없이 평가용 모델 파일로 추론합니다.",
        "implementation": [
          "수량·크기 회귀 모델을 GroupKFold로 검증",
          "Huber+GBR와 TabM의 크기 추정 결과 결합",
          "특징 계산 함수와 부피·형태 변환 함수를 학습·추론에서 공유",
          "ONNX opset 17로 변환한 뒤 원본 출력과 비교"
        ],
        "source": {
          "title": "라벨링·학습 과정",
          "url": "https://github.com/JM-KIMM/CJ-Challenge-CCTV/blob/main/train_src/README.md"
        },
        "reason": "같은 특징을 두 곳에서 따로 구현하면 작은 수정도 서로 다르게 적용될 수 있어 추론 코드의 함수를 학습에서도 재사용했습니다. 전체 크기와 가로·세로·높이의 비율을 따로 보정하기 위해 부피와 형태 비율을 분리했고, ONNX 변환으로 생긴 차이도 모델 자체의 오차와 구분해 확인했습니다."
      }
    ],
    "flow": [
      {
        "title": "라벨링·학습",
        "detail": "박스·레일 윤곽과 꼭짓점 학습"
      },
      {
        "title": "보정·추적",
        "detail": "길이 단위 보정과 시간축 추적"
      },
      {
        "title": "수량·크기 추정",
        "detail": "수량 회귀와 크기 모델을 별도 계산"
      },
      {
        "title": "결과 결합",
        "detail": "박스별 크기 목록 생성"
      }
    ],
    "overviewFigure": "measurement",
    "figures": [
      {
        "id": "measurement",
        "kind": "image",
        "image": "assets/project-evidence/cj-size-inference.jpg",
        "alt": "박스·레일 분할과 꼭짓점으로 계산한 가로·세로·높이 추론 결과",
        "presentation": "frame",
        "title": "분할과 꼭짓점 기반 크기 측정",
        "caption": "왼쪽은 분할 결과와 원거리 재탐지 영역, 오른쪽은 꼭짓점을 이용한 변 길이 계산 결과입니다. 학습용 정답 라벨이 아닌 모델 추론 화면입니다.",
        "source": {
          "title": "알고리즘 해설",
          "url": "docs/cj-algorithm-note.html#s5"
        }
      },
      {
        "id": "calibration",
        "kind": "image",
        "image": "assets/project-evidence/cj-calibration-v2.jpg",
        "alt": "레일 실제 폭으로 화면 위치별 픽셀 단위를 보정하는 과정",
        "presentation": "document",
        "title": "화면 위치에 따른 길이 보정",
        "caption": "측정 위치에서 레일 양쪽 경계 사이의 픽셀 폭을 구하고, 실제 폭 62.3cm를 기준으로 길이 환산 비율을 계산했습니다.",
        "source": {
          "title": "알고리즘 해설 · 길이 환산",
          "url": "docs/cj-algorithm-note.html#s2"
        }
      }
    ],
    "limitations": [
      "카메라가 고정되고 레일이 충분히 보이는 조건을 가정합니다. 새 시점에서는 보정값을 다시 검증해야 합니다.",
      "검출 단계별 변경 전후 개선 수치는 공개 자료만으로 확인되지 않아 전체 순위와 구분했습니다."
    ],
    "reflection": "수량 모델에는 31개 특성, 크기 모델에는 27개 특성을 사용했습니다. 두 모델의 출력을 합쳐 영상마다 추정한 수량에 맞는 박스별 치수 목록을 만들었습니다.",
    "resources": [
      {
        "title": "라벨링·학습 과정",
        "url": "https://github.com/JM-KIMM/CJ-Challenge-CCTV/blob/main/train_src/README.md"
      },
      {
        "title": "알고리즘 해설",
        "url": "docs/cj-algorithm-note.html"
      }
    ],
    "architectureIntro": "박스와 레일의 윤곽, 꼭짓점을 라벨링해 검출 모델을 학습했습니다. 추론 단계에서는 레일을 기준으로 크기를 보정하고, 수량과 크기를 별도로 추정한 뒤 박스별 크기 목록으로 결합합니다.",
    "verification": "수량·크기 회귀 모델은 GroupKFold로 검증했고, 원본 모델과 ONNX 모델의 출력도 비교했습니다. 공개 재현 문서에 해당 검증을 통과한 기록이 있습니다. 단계별 변경 전후의 개선 수치는 확인되지 않아 최종 순위와 별도로 제시하지 않았습니다."
  },
  "visionchef": {
    "cardLine": "보유 재료로 레시피를 찾고, 조리 중 음성으로 영상 검색과 타이머를 실행하는 서비스를 만들었습니다.",
    "lede": "“사과 써는 법 영상 보여줘”라는 요청이 들어오면 검색 결과가 조리 화면에 떠야 합니다. 음성 요청을 해석한 모델이 도구를 제안하고 서버가 실행 조건을 확인해 화면에 결과를 반영하도록 구성했습니다.",
    "ownershipNote": "4인 팀에서 레시피 검색·도구 호출·음성 응답 기능을 담당하고, 팀에서 개발한 재료 인식·프론트엔드와 연결했습니다.",
    "problem": "요리 중에는 손을 쓰기 어려워 검색·타이머 설정·조리 단계 확인을 위해 화면을 조작하기 불편합니다. 음성으로 답변만 해서는 타이머나 화면이 실제로 바뀌지 않기 때문에, 사용자의 요청을 기능 실행까지 연결해야 했습니다.",
    "result": "재료 인식·레시피 추천·조리 안내·음성 도구 실행을 연결한 서비스를 시연하고 인공지능 종합설계 장려상을 받았습니다.",
    "decisions": [
      {
        "title": "보유 재료로 검색 결과 좁히기",
        "basis": "design",
        "situation": "“계란”과 “달걀”처럼 같은 재료를 다른 이름으로 부를 수 있습니다. 또한 검색 유사도가 높은 레시피라도 가지고 있지 않은 재료가 많이 필요하면 실제로 요리하기 어렵습니다.",
        "approach": "동의어 사전으로 재료명을 정규화하고 bge-m3·ChromaDB로 레시피 후보를 검색했습니다. 최종 추천 개수보다 많은 후보를 찾은 뒤, 재료 집합의 포함 관계와 보유 재료 활용 수, 유사도를 반영해 재정렬했습니다.",
        "expectation": "문장 유사도와 실제 재료 조건을 함께 고려해 보유 재료로 만들 수 있는 후보를 우선하려 했습니다.",
        "outcome": "벡터 검색 결과에 재료 조건을 추가로 적용하는 추천 기능을 구현했습니다. 표현이 비슷한 레시피를 찾는 단계와 보유 재료를 확인하는 단계를 나누었습니다.",
        "implementation": [
          "동의어 사전으로 같은 재료의 표기 통일",
          "최종 추천 개수보다 많은 후보 검색",
          "재료 포함 관계·보유 재료 활용 수·벡터 유사도로 재정렬"
        ],
        "source": {
          "title": "레시피 검색 코드",
          "url": "https://github.com/JM-KIMM/VisionChef/blob/main/LLM/RAG/rag.py"
        },
        "reason": "검색 결과가 질문과 비슷하다는 것과 현재 재료로 만들 수 있다는 것은 다른 조건입니다. 따라서 재료 이름을 먼저 통일하고, 의미가 비슷한 레시피를 찾은 뒤 필요한 재료와 보유 재료를 비교해 순서를 다시 정했습니다."
      },
      {
        "title": "서버에서 도구 호출 검증하기",
        "basis": "design",
        "situation": "모델이 “타이머를 설정했습니다”라고 답해도 실제 타이머가 실행되는 것은 아닙니다. 모델의 자유로운 문장을 그대로 기능 호출에 사용하면 잘못된 도구 이름이나 인자가 전달될 수 있습니다.",
        "approach": "타이머, 영상 검색, 자막 읽기, 레시피 검색, 단계 이동만 허용하고 JSON 형식의 tool_call을 파싱했습니다. 서버가 실행 결과를 반환하며, 타이머와 단계 이동은 UI action으로 전달해 화면 상태를 바꾸도록 구성했습니다.",
        "expectation": "답변과 실행을 구분하고 서버가 검증할 수 있는 범위에서만 기능을 호출하게 하려 했습니다.",
        "outcome": "최대 3단계까지 도구를 실행하는 루프를 구현했습니다. 발표에서 음성 요청에 따라 영상 검색이 실행되고 결과가 화면에 표시되는 과정을 시연했습니다.",
        "implementation": [
          "허용 도구 목록·JSON 파싱·MAX_AGENT_STEPS=3 적용",
          "타이머 설정과 단계 이동을 UI action으로 반환",
          "시간이나 단계 번호가 0 이하이면 재질문",
          "전체 단계 수를 넘는 번호는 유효한 범위로 보정"
        ],
        "source": {
          "title": "에이전트 코드",
          "url": "https://github.com/JM-KIMM/VisionChef/blob/main/Web/Backend/server.py"
        },
        "figure": "tools",
        "reason": "모델의 답변과 실제 실행 결과를 일치시키려면 서버가 해석하고 확인할 수 있는 형태로 요청을 받아야 했습니다. 그래서 모델은 도구와 인자를 제안하고, 서버는 허용된 도구와 입력값을 확인한 뒤 실행하도록 역할을 나누었습니다. 화면 변경과 음성 답변도 같은 실행 결과를 사용하게 했습니다."
      },
      {
        "title": "검색 호출이 누락될 때의 처리",
        "basis": "design",
        "situation": "사용자가 분명하게 영상을 요청해도 모델이 검색 도구를 호출하지 않을 수 있습니다. 벡터 DB나 외부 음성 기능을 사용할 수 없는 경우에도 기본 기능을 이어갈 방법이 필요했습니다.",
        "approach": "첫 응답에 영상 검색 호출이 없으면 영상 요청 의도를 확인해 규칙 기반 검색을 실행했습니다. 벡터 DB를 사용할 수 없을 때는 재료 집합을 비교해 레시피를 찾고, 음성 출력에는 서비스 설정에 따른 대체 처리를 추가했습니다.",
        "expectation": "일반 대화는 모델이 처리하되 명확한 기능 요청과 외부 의존성 문제는 별도로 처리해 중단을 줄이고자 했습니다.",
        "outcome": "영상 검색 호출 누락을 보완하고 벡터 DB 없이도 재료 조건으로 레시피를 검색할 수 있도록 구현했습니다. 음성 기능도 설정에 따라 다른 처리를 사용할 수 있게 구성했습니다.",
        "implementation": [
          "첫 응답의 영상 요청 의도와 도구 호출 유무 확인",
          "벡터 DB가 없으면 재료 집합 기반 검색 사용",
          "음성 서비스 설정에 따른 대체 처리"
        ],
        "source": {
          "title": "에이전트 코드",
          "url": "https://github.com/JM-KIMM/VisionChef/blob/main/Web/Backend/server.py"
        },
        "reason": "의도가 명확한 요청은 도구 선택이 누락됐다는 이유로 끝내지 않도록 보완했습니다. 다만 모든 대화에 규칙을 적용하면 원하지 않는 검색이 실행될 수 있기 때문에, 영상 요청 의도가 명확하고 첫 응답에 도구 호출이 없는 경우에만 적용했습니다. 벡터 DB가 없을 때는 이미 보유한 재료 정보로 검색을 이어가도록 했습니다."
      }
    ],
    "flow": [
      {
        "title": "재료 확인",
        "detail": "인식 결과와 사용자가 확인한 재료 반영"
      },
      {
        "title": "레시피 검색",
        "detail": "재료명 통일·후보 검색·재료 조건 비교"
      },
      {
        "title": "조리 안내",
        "detail": "레시피와 현재 단계를 음성 대화에 반영"
      },
      {
        "title": "도구 실행",
        "detail": "타이머·영상 검색·자막·단계 이동"
      }
    ],
    "figures": [
      {
        "id": "tools",
        "kind": "image",
        "image": "assets/project-evidence/visionchef-agent-ui-v2.jpg",
        "alt": "음성으로 사과 써는 영상을 요청하고 검색 결과를 표시하는 발표 화면",
        "presentation": "document",
        "title": "음성 요청과 도구 실행",
        "caption": "영상 요청을 받은 뒤 검색 도구를 호출하고 결과를 화면에 표시한 시연입니다.",
        "source": {
          "title": "VisionChef 발표 자료",
          "url": "docs/visionchef-presentation.pdf"
        }
      }
    ],
    "limitations": [
      "도구 선택 정확도, 응답 지연, 대체 경로 사용률의 정량 평가가 필요합니다.",
      "추천 적합도와 실제 사용자 평가는 측정하지 않았습니다. CV 오인식이나 외부 API 실패도 남아 있는 과제입니다."
    ],
    "reflection": "서버는 한 요청에서 도구를 최대 세 단계까지 실행합니다. 사용자가 영상 검색을 명시했는데 모델이 호출을 빠뜨리면 서버가 검색을 이어서 처리합니다.",
    "resources": [
      {
        "title": "발표 자료",
        "url": "docs/visionchef-presentation.pdf"
      }
    ],
    "architectureIntro": "인식한 재료와 사용자가 확인한 재료를 바탕으로 레시피를 추천합니다. 요리를 시작한 뒤에는 현재 조리 단계를 대화에 반영하고, 타이머나 영상 검색 요청을 서버의 도구 실행과 화면 변경으로 연결합니다.",
    "verification": "시연에서는 검색 기능의 실행 여부를 확인했습니다. 다양한 음성 요청에 대한 도구 선택 정확도와 응답 시간은 별도로 측정하지 않았습니다."
  },
  "seongnam-xai": {
    "cardLine": "성남시 행정동별 상권 데이터를 24개월간 비교하고, 지표 차이를 지도와 AI 해설로 보여줬습니다.",
    "lede": "종합 순위가 비슷한 두 동도 수요와 접근성은 크게 다를 수 있습니다. 지도에서 행정동을 고르면 세부 지표를 비교하고, 화면에 표시된 값을 근거로 지역별 특징을 읽을 수 있게 했습니다.",
    "ownershipNote": "성남시 공공데이터 활용 시각화 경진대회에서 팀장을 맡아 분석 구조를 설계했습니다. 대시보드의 지표를 A.X에 전달해 지역별 차이를 설명하는 기능을 구현했습니다.",
    "problem": "매출 순위만으로는 지역마다 다른 수요·접근성·소비 여력을 설명하기 어렵습니다. 표준화된 점수나 군집 번호도 사용자가 바로 이해하기는 어려웠기 때문에, 세부 지표를 비교하는 화면과 그 수치를 풀어 설명하는 기능을 함께 구성했습니다.",
    "result": "24개월 동안 수집한 행정동별 월간 관측값 1,199개를 조회·비교할 수 있는 FastAPI 대시보드와 로컬 LLM 해설 기능을 구현했습니다.",
    "decisions": [
      {
        "title": "행정동별 지표 비교",
        "basis": "design",
        "situation": "매출이 높다는 사실만으로 생활 수요, 접근성, 소비 여력이 모두 좋다고 볼 수는 없습니다. 종합점수가 같더라도 점수를 구성하는 지역별 조건은 다를 수 있습니다.",
        "approach": "월·행정동별 데이터를 합쳐 23개 파생지표를 만들고 다섯 가지 관점으로 묶었습니다. 대시보드에는 상대 지수, 군집별 특성, 세부 지표를 표시해 종합 순위에서 개별 항목까지 확인할 수 있도록 구성했습니다.",
        "expectation": "순위뿐 아니라 어떤 지표가 강점·약점에 기여했는지 사용자가 비교할 수 있게 하려 했습니다.",
        "outcome": "행정동 검색, 지도, 상·하위 지역 비교와 유형별 프로필을 구현했습니다. 첫 달은 49개, 이후에는 50개 행정동을 포함해 총 1,199개 관측값을 구성했습니다.",
        "implementation": [
          "월·행정동을 공통 키로 데이터 결합",
          "비율·밀도 파생지표 계산과 표준화",
          "종합 지수(final_index)·군집(cluster)·세부 지표를 함께 표시"
        ],
        "source": {
          "title": "분석 산출물·대시보드",
          "url": "https://github.com/JM-KIMM/seongnam"
        },
        "figure": "dashboard",
        "reason": "사용자가 지역의 강점과 약점을 이해하려면 순위뿐 아니라 그 순위가 나온 근거까지 볼 수 있어야 했습니다. 또한 지표마다 단위와 규모가 달랐기 때문에 비율·밀도 지표와 표준화를 적용하고, 종합 지수와 세부 지표를 함께 제공했습니다."
      },
      {
        "title": "가중치별 군집 분리도",
        "basis": "experiment",
        "situation": "엔트로피와 PCA 중 어떤 가중치를 사용하는지에 따라 종합 지수와 군집 결과가 달라졌습니다. 한 방식의 결과만 보고 결정할 수 없어 비교 기준이 필요했습니다.",
        "approach": "PCA와 엔트로피 가중치로 각각 계산한 점수를 K-means에 사용하고, 동일한 k=4 조건에서 실루엣 점수를 비교했습니다. 비교 결과에 따라 PCA 가중치를 사용했습니다.",
        "expectation": "임의 판단만으로 가중치를 선택하지 않고 같은 군집 조건의 비교 결과를 선택 근거로 삼으려 했습니다.",
        "outcome": "실루엣 점수는 PCA 0.6444, 엔트로피 0.3858로 PCA가 더 높았습니다. 이 비교 실험의 군집 수는 4개이며, 최종 서비스에서 제공하는 5개 유형과는 구분했습니다.",
        "implementation": [
          "PCA·엔트로피 가중치로 지수를 각각 계산",
          "군집 수 k=4로 조건을 맞춰 실루엣 점수 비교",
          "가중치와 재표준화 결과를 CSV로 저장"
        ],
        "source": {
          "title": "가중치·군집 비교 실험",
          "url": "https://github.com/JM-KIMM/seongnam/blob/main/analysis/notebooks/02_commercial_area_clustering.ipynb"
        },
        "figure": "weighting",
        "reason": "가중치뿐 아니라 군집 수도 바꾸면 결과 차이가 어디서 생겼는지 구분하기 어렵습니다. 그래서 군집 수를 k=4로 고정하고 가중치 방식을 비교했습니다. 같은 군집 안의 유사성과 다른 군집과의 구분 정도를 살펴보기 위해 실루엣 점수를 기준으로 삼았습니다."
      },
      {
        "title": "지표 계산과 A.X 해설",
        "basis": "design",
        "situation": "군집 번호와 표준화된 점수만으로는 비전문가가 지역의 특성을 이해하기 어렵습니다. 그렇다고 LLM에 계산까지 맡기면 화면의 수치와 해설이 달라질 수 있습니다.",
        "approach": "분석 노트북에서 지표를 산출하고 CSV로 저장했습니다. 서버가 이 데이터를 제공하면 웹 화면은 선택한 행정동의 종합지수·세부지표·상대 수준을 JSON으로 구성합니다. 서버는 이 JSON과 해석 규칙을 프롬프트에 넣어 로컬 A.X-4.0-Light를 호출합니다.",
        "expectation": "분석 과정을 유지하면서 통계 용어를 직접 해석하지 않아도 수치의 의미를 이해할 수 있게 돕고자 했습니다.",
        "outcome": "지도와 지표 비교, 로컬 LLM 해설을 한 화면에 연결했습니다. 사용자는 선택한 지역의 수치와 그에 대한 설명을 함께 확인할 수 있습니다.",
        "implementation": [
          "분석 노트북에서 지표 산출 후 CSV 저장",
          "웹 화면에서 선택 행정동의 해설용 JSON 구성",
          "FastAPI에서 프롬프트 구성 후 로컬 A.X 호출"
        ],
        "source": {
          "title": "해설 프롬프트·모델 호출 코드",
          "url": "https://github.com/JM-KIMM/seongnam/blob/main/server.py"
        },
        "reason": "설명을 읽는 사람이 실제 지표와 내용을 대조할 수 있어야 했기 때문에, 지표 산출과 LLM 해설을 분리했습니다. 분석 노트북에서 계산한 값을 웹 화면에 제공하고, 화면에서 선택 지역의 수치와 상대 수준을 JSON으로 묶어 모델에 전달합니다. 모델에는 이 근거의 의미를 설명하도록 지시했습니다."
      }
    ],
    "flow": [
      {
        "title": "데이터 통합",
        "detail": "월·행정동 기준으로 1,199개 관측값 구성"
      },
      {
        "title": "지표 계산",
        "detail": "23개 파생지표와 PCA 가중치 적용"
      },
      {
        "title": "지도·비교",
        "detail": "지역별 상대 지수와 5개 유형 표시"
      },
      {
        "title": "해설 생성",
        "detail": "계산된 근거를 로컬 A.X에 전달"
      }
    ],
    "figures": [
      {
        "id": "dashboard",
        "kind": "image",
        "image": "assets/project-previews/seongnam-xai.jpg",
        "alt": "성남시 행정동 지도와 선택 지역의 지표 비교 화면",
        "presentation": "frame",
        "title": "선택한 지역의 분석 지표",
        "caption": "지역을 선택하면 지수와 유형, 세부 지표를 비교할 수 있습니다. 자연어 해설 기능은 시연 영상에서 확인할 수 있습니다.",
        "source": {
          "title": "대시보드 코드",
          "url": "https://github.com/JM-KIMM/seongnam"
        }
      },
      {
        "id": "weighting",
        "kind": "table",
        "title": "가중치 방식별 군집 비교",
        "columns": [
          "가중치 방식",
          "군집 수",
          "Silhouette"
        ],
        "rows": [
          [
            "PCA",
            "k=4",
            "0.6444"
          ],
          [
            "엔트로피",
            "k=4",
            "0.3858"
          ]
        ],
        "note": "실루엣 점수는 높을수록 좋습니다. 군집 수를 k=4로 고정한 비교이며, 최종 서비스의 5개 유형에 대한 점수가 아닙니다.",
        "caption": "같은 군집 조건에서 PCA의 실루엣 점수가 더 높아 PCA 가중치를 선택했습니다.",
        "source": {
          "title": "가중치·군집 비교 실험",
          "url": "https://github.com/JM-KIMM/seongnam/blob/main/analysis/notebooks/02_commercial_area_clustering.ipynb"
        }
      }
    ],
    "limitations": [
      "지수는 지역 비교용 상대 값이며 미래 매출 예측이나 인과 효과가 아닙니다.",
      "k=4 비교와 최종 5개 유형 선택의 근거를 더 명확히 문서화할 필요가 있습니다.",
      "LLM 해설이 실제 사용자 이해도를 높였는지는 별도 평가가 필요합니다."
    ],
    "reflection": "첫 달 49개 동과 이후 23개월간 매월 50개 동을 합쳐 관측값 1,199개를 구성했습니다. 각 지역의 점수는 대시보드에서 계산하고 A.X에는 해설에 필요한 수치를 전달했습니다.",
    "resources": [
      {
        "title": "가중치·군집 비교 실험",
        "url": "https://github.com/JM-KIMM/seongnam/blob/main/analysis/notebooks/02_commercial_area_clustering.ipynb"
      }
    ],
    "architectureIntro": "지표 산출, 지도 표시, LLM 해설을 분리했습니다. 분석 결과를 CSV로 저장해 서버에서 제공하고, 화면이 선택 지역의 근거를 구성해 해설을 요청합니다.",
    "verification": "가중치 방식을 비교한 k=4 실험에서 실루엣 점수는 PCA 0.6444, 엔트로피 0.3858이었습니다. 이 결과를 PCA 선택의 근거로 사용했습니다. 해당 점수는 최종 서비스의 5개 유형에 대한 평가나 미래 매출 예측 정확도를 뜻하지 않습니다."
  },
  "undergraduate-research-smishing": {
    "cardLine": "한국어 문자 18,270건을 구축·공개하고, 정상 문자와 사칭 문자를 구별하는 여섯 모델을 비교했습니다.",
    "lede": "실제 안내 문자와 사칭 문자는 같은 기관명을 쓰기도 합니다. 메시지를 8개 유형으로 묶어 같은 주제의 문자를 대조하고, 여섯 모델의 탐지 성능을 비교해 논문으로 정리했습니다.",
    "ownershipNote": "AIF.Lab 학부연구생으로 문자 메시지를 라벨링하고 학습 데이터 구조를 설계했습니다. GPT-4o로 판단 근거를 생성해 EXAONE을 학습하고, 모델별 평가 결과를 논문에 정리했습니다.",
    "problem": "정상 결제·배송 알림에도 스미싱 문자와 비슷한 단어나 URL이 포함됩니다. 단어만으로 정상 문자와 사칭 문자를 구분하기 어렵고, 분류 정답만으로는 판단 이유를 설명하는 모델을 학습시킬 수 없었습니다. 그래서 메시지 분류 라벨과 판단 근거를 별도로 구성하고, 분류 성능과 설명 기능을 나누어 살펴봤습니다.",
    "result": "한국어 메시지 18,270건으로 구성한 데이터셋을 구축·공개하고 모델 비교 결과를 논문으로 작성했습니다. 분류 정확도는 CNN 0.9908, EXAONE 0.9261로 나타났습니다.",
    "decisions": [
      {
        "title": "같은 주제의 정상·사칭 문자",
        "basis": "design",
        "situation": "URL이나 금액은 정상 결제·배송 알림에도 등장합니다. 이런 표현만으로 스미싱을 구분하거나 광고 문자를 스미싱에 포함하면 정상 문자를 잘못 분류할 수 있습니다.",
        "approach": "KISA에서 공격 사례로 분류한 문자와 개인 모바일 기기·공공자료 등에서 수집한 정상 문자를 구분했습니다. 광고·마케팅 문자는 스미싱과 분리하고, 메시지를 8개 유형으로 정리해 같은 유형의 정상·사칭 사례를 대조할 수 있게 했습니다.",
        "expectation": "같은 유형의 정상·스미싱을 대조해 단어뿐 아니라 사칭 맥락과 요구 행동을 학습할 수 있는 데이터를 만들고자 했습니다.",
        "outcome": "정상·스미싱 메시지 18,270건을 구성했습니다. 결제·공공기관·택배 등 유형별 비교 사례와 수집 기준은 논문 Table 1에 정리했습니다.",
        "implementation": [
          "KISA 연구 목적 승인을 받아 최근 5개년 공격 사례 수집",
          "실제 문자와 일상 대화에서 정상 데이터 수집",
          "정상·스미싱 분류 라벨과 메시지 유형을 별도 필드로 저장",
          "같은 주제의 정상 안내와 사칭 문자가 요구하는 행동 비교"
        ],
        "source": {
          "title": "연구 논문",
          "url": "docs/smishing-paper.pdf#page=2"
        },
        "reason": "같은 결제 안내라도 실제 알림인지 기관을 사칭한 요구인지에 따라 라벨이 달라집니다. 따라서 특정 단어보다 사칭 맥락과 요구 행동을 비교할 수 있어야 했습니다. 이를 위해 정상·스미싱 분류 라벨과 메시지의 주제·유형을 별도로 기록했습니다."
      },
      {
        "title": "설명 학습용 데이터 구성",
        "basis": "design",
        "situation": "정상인지 스미싱인지만 표시한 데이터에는 판단 이유가 담겨 있지 않습니다. 메시지의 어느 표현이 위험한지 설명하는 모델을 학습시키려면 메시지별 설명 데이터가 추가로 필요했습니다.",
        "approach": "GPT-4o 시스템 프롬프트에 금융 보안 전문가 역할, 스미싱 정의, 기관·자녀 사칭과 미납 벌금 사례, 예방 수칙을 넣었습니다. 메시지 원문과 함께 생성된 설명을 저장하고, label·type·explanation 필드로 나누어 EXAONE 학습 데이터를 구성했습니다.",
        "expectation": "일반적인 경고 문구가 아니라 원문에 대응하는 이유를 생성하고, EXAONE이 분류와 설명을 함께 학습하게 하려 했습니다.",
        "outcome": "메시지 원문·분류 라벨·유형·설명을 함께 구성해 EXAONE 학습에 사용했습니다. 사람이 수행한 라벨링과 GPT-4o의 설명 생성 과정을 구분해 논문에 정리했습니다.",
        "implementation": [
          "스미싱 정의·공격 사례·예방 수칙을 프롬프트에 제공",
          "GPT-4o의 설명을 explanation 필드에 저장",
          "분류 결과와 설명을 함께 출력하도록 EXAONE 학습 데이터 구성"
        ],
        "source": {
          "title": "연구 논문",
          "url": "docs/smishing-paper.pdf#page=3"
        },
        "figure": "annotation",
        "reason": "일반적인 주의 문구를 반복하는 대신 원문에 근거한 이유를 학습시키고자 했습니다. 그래서 스미싱의 정의와 실제 공격 유형을 프롬프트에 제공해 설명을 생성했습니다. 사람이 정한 분류 라벨과 모델이 생성한 설명은 성격이 다르기 때문에 데이터에서도 따로 저장했습니다."
      },
      {
        "title": "분류 정확도와 설명 품질",
        "basis": "experiment",
        "situation": "생성형 모델은 판단 이유를 문장으로 설명할 수 있지만, 그 기능만으로 스미싱을 더 정확하게 구분한다고 볼 수는 없습니다. 작은 분류 모델과 실제 탐지 성능을 비교할 필요가 있었습니다.",
        "approach": "CNN, FastText, KcELECTRA, EXAONE, Gemini, ChatGPT를 평가했습니다. 모델별 학습·평가 조건과 분류 지표를 논문에 정리하고, 설명을 생성하는 기능과 정확히 분류하는 성능을 구분해 비교했습니다.",
        "expectation": "설명 기능만 보고 모델을 선택하지 않고 탐지 성능과 설명 제공의 역할을 구분할 근거를 얻고자 했습니다.",
        "outcome": "분류 정확도는 CNN 0.9908, EXAONE 0.9261로 CNN이 더 높았습니다. 이 비교에서는 설명을 생성할 수 있는 모델이 분류에서도 더 좋은 결과를 내지는 않았습니다.",
        "implementation": [
          "Accuracy·Macro F1·클래스별 Precision과 Recall 비교",
          "모델별 학습·평가 조건을 논문에 기록",
          "분류 지표와 생성된 설명의 정확성을 별도 평가 대상으로 구분"
        ],
        "source": {
          "title": "연구 논문",
          "url": "docs/smishing-paper.pdf#page=4"
        },
        "figure": "benchmark",
        "reason": "설명 기능이 있다는 이유만으로 모델을 선택하지 않기 위해 분류 성능을 별도로 평가했습니다. 전체 정답 비율뿐 아니라 클래스별 성능도 살펴봐야 했기 때문에 Accuracy와 Macro F1, 정밀도·재현율을 함께 확인했습니다."
      }
    ],
    "flow": [
      {
        "title": "수집·라벨링",
        "detail": "정상·스미싱 라벨과 메시지 유형 부여"
      },
      {
        "title": "설명 데이터 생성",
        "detail": "GPT-4o로 메시지별 판단 근거 생성"
      },
      {
        "title": "학습·모델 비교",
        "detail": "EXAONE 학습 및 분류 모델 성능 비교"
      },
      {
        "title": "논문 작성",
        "detail": "데이터 구축 방법과 실험 결과 정리"
      }
    ],
    "followUp": {
      "title": "탐지 결과와 판단 이유를 보여주는 서비스",
      "description": "연구 이후 5인 팀으로 후속 서비스를 구현했습니다. 사용자가 메시지를 입력하면 탐지 결과와 판단 이유를 함께 확인할 수 있습니다."
    },
    "figures": [
      {
        "id": "annotation",
        "kind": "image",
        "image": "assets/project-evidence/smishing-dataset-v2.jpg",
        "alt": "GPT-4o 설명 생성 구조와 정상·스미싱 사례 비교표",
        "presentation": "document",
        "title": "라벨링 기준과 설명 생성",
        "caption": "Fig. 2에는 스미싱 관련 지식을 활용한 설명 생성 과정을, Table 1에는 같은 유형의 정상·스미싱 사례를 정리했습니다.",
        "source": {
          "title": "연구 논문",
          "url": "docs/smishing-paper.pdf#page=3"
        }
      },
      {
        "id": "benchmark",
        "kind": "table",
        "title": "모델별 분류 결과",
        "columns": [
          "모델",
          "Accuracy",
          "Macro F1"
        ],
        "rows": [
          [
            "CNN",
            "0.9908",
            "0.9900"
          ],
          [
            "FastText",
            "0.9378",
            "0.9368"
          ],
          [
            "KcELECTRA",
            "0.9289",
            "0.9247"
          ],
          [
            "EXAONE",
            "0.9261",
            "0.9217"
          ],
          [
            "Gemini",
            "0.8950",
            "0.8944"
          ],
          [
            "ChatGPT",
            "0.7079",
            "0.6786"
          ]
        ],
        "note": "Accuracy와 Macro F1은 높을수록 좋습니다. 논문 Table 2의 결과이며 모델별 학습·평가 조건은 원문에 따릅니다.",
        "caption": "분류 성능을 비교한 결과입니다. 생성된 설명의 정확성이나 사용자 이해도를 측정한 수치는 아닙니다.",
        "source": {
          "title": "연구 논문",
          "url": "docs/smishing-paper.pdf#page=4"
        }
      }
    ],
    "limitations": [
      "유사 문장 변형이 포함된 데이터의 분할 성능만으로 새로운 공격 유형에 대한 성능을 보장할 수 없습니다.",
      "생성된 설명의 정확성과 사용자 이해도는 분류 지표와 별도로 검증해야 합니다."
    ],
    "reflection": "같은 주제의 정상 문자와 사칭 문자를 대조할 수 있도록 유형을 기록했습니다. EXAONE 학습에는 분류 라벨과 유형에 GPT-4o가 생성한 판단 근거를 더했습니다.",
    "scopeNote": "공개 저장소에는 연구 소개와 데이터셋 링크를 제공했습니다. 전체 학습 코드와 후속 서비스 코드는 공개되어 있지 않습니다.",
    "resources": [
      {
        "title": "연구 논문",
        "url": "docs/smishing-paper.pdf"
      },
      {
        "title": "공개 데이터셋",
        "url": "https://huggingface.co/datasets/jmjmjm3/kor-smishing-message"
      }
    ],
    "architectureIntro": "수집한 메시지에 정상·스미싱 라벨과 메시지 유형을 부여했습니다. 여기에 GPT-4o가 생성한 판단 근거를 추가해 EXAONE을 학습하고, 다른 분류 모델 및 LLM과 성능을 비교했습니다.",
    "verification": "Accuracy와 Macro F1, 클래스별 정밀도·재현율로 분류 성능을 비교했습니다. 이 지표만으로 생성된 설명의 정확성까지 판단할 수는 없기 때문에, 탐지 성능과 설명 기능은 구분해 해석했습니다."
  },
  "financial-rag": {
    "cardLine": "금융보안 문서 10,913개 조각에서 답변 근거를 검색하고, 관련성이 높은 문서만 최대 5개까지 추렸습니다.",
    "lede": "평가 질문과 법령이 같은 내용을 다른 표현으로 기술하면 검색에서 필요한 조항을 놓칠 수 있습니다. 질문 표현을 늘려 후보를 모은 뒤 BGE로 질문과 문서의 관련성을 다시 평가했습니다.",
    "ownershipNote": "4인 팀의 팀장으로 문서 수집·정규화와 검색·리랭킹 과정의 설계 및 구현을 총괄했습니다.",
    "problem": "법률·판례·보안 지식이 서로 다른 형식의 문서에 흩어져 있었고, 질문에 쓰인 표현도 문서의 용어와 달랐습니다. 필요한 근거를 놓치지 않으면서 관련 없는 문단은 답변 입력에서 걸러내야 했습니다. 객관식과 주관식의 제출 형식이 달랐기 때문에 답변 생성 규칙도 나누었습니다.",
    "result": "2025 금융 AI Challenge에서 283팀 중 Private 6위를 기록했습니다.",
    "decisions": [
      {
        "title": "금융 문서 정제와 검색 색인",
        "basis": "design",
        "situation": "금융·보안 지식을 모델 학습에만 반영하면 문서가 바뀔 때마다 재학습이 필요합니다. 검색 방식을 사용하더라도 OCR 오류, 반복 머리말, 잘못 나뉜 조항이 그대로 남아 있으면 필요한 근거를 찾기 어려울 수 있습니다.",
        "approach": "생성 모델의 가중치는 고정했습니다. TIFF 문서는 OCR로 텍스트를 추출하고, PDF와 Wikipedia 문서는 정제·필터링한 뒤 작은 문서 단위인 청크로 나누었습니다. 청크를 임베딩해 FAISS 인덱스를 만들고, 청크 본문과 출처 정보는 별도로 관리해 검색 결과와 연결했습니다.",
        "expectation": "모델 재학습 대신 문서 교체가 가능하고, 답변 오류를 살필 때 검색 근거부터 확인할 수 있는 구조를 만들려 했습니다.",
        "outcome": "법률·보안·Wikipedia 문서 등을 정리해 총 10,913개 청크를 구성했습니다. 검색 결과를 원문과 대조할 수 있도록 출처 정보를 함께 관리했습니다.",
        "implementation": [
          "TIFF OCR과 PDF 텍스트 정제",
          "청크별 본문·출처 메타데이터 구성",
          "Arctic Embed로 임베딩하고 FAISS IndexFlatIP에 저장"
        ],
        "source": {
          "title": "대회 제출 자료",
          "url": "docs/financial-rag.pdf"
        },
        "reason": "문서가 바뀌었을 때 생성 모델을 다시 학습하지 않고 검색 자료를 갱신할 수 있어야 했기 때문에 RAG를 선택했습니다. 답변이 틀렸을 때 어떤 자료를 참고했는지 확인할 수 있도록, 문서를 같은 검색 단위로 정리하고 출처도 함께 저장했습니다."
      },
      {
        "title": "질문 확장과 근거 재정렬",
        "basis": "design",
        "situation": "질문 하나의 표현으로만 검색하면 다른 용어로 작성된 근거를 놓칠 수 있습니다. 반대로 검색 개수만 늘리면 질문과 관련 없는 문단까지 답변에 들어갈 수 있습니다.",
        "approach": "원문과 같은 유형의 질문을 추가 생성하고, 각 질문으로 FAISS에서 최대 50개 후보를 검색했습니다. 코사인 유사도 필터를 적용하고 중복을 제거한 뒤 BGE Cross-Encoder로 관련성을 다시 평가했습니다. 최종적으로 임계값을 통과한 문서 중 최대 5개를 답변 근거로 사용했습니다.",
        "expectation": "질문 증강은 근거 누락을 줄이는 데, 리랭킹은 후보 중 필요한 문서를 고르는 데 사용하고 두 단계의 설정을 따로 조정하려 했습니다.",
        "outcome": "최종 제출에는 코사인 유사도 0.5와 리랭커 점수 0.85를 임계값으로 적용했습니다. 후보를 찾는 단계와 답변에 넣을 문서를 고르는 단계를 각각 조정할 수 있도록 구성했습니다.",
        "implementation": [
          "원래 질문과 증강 질문을 각각 임베딩",
          "질문별 후보 검색 후 중복 제거·유사도 필터 적용",
          "질문–문단 쌍을 BGE Cross-Encoder로 재평가",
          "임계값을 통과한 문서 중 최대 5개 선택"
        ],
        "source": {
          "title": "대회 제출 자료",
          "url": "docs/financial-rag.pdf#page=11"
        },
        "reason": "근거를 빠뜨리지 않으려면 검색 범위를 넓혀야 하지만, 찾은 문서를 모두 답변에 넣는 것은 적절하지 않았습니다. 그래서 질문 증강으로 후보를 넓게 찾고, 질문과 문단을 함께 평가하는 Cross-Encoder로 최종 근거를 고르는 역할을 나누었습니다."
      },
      {
        "title": "문제 유형별 답변 형식",
        "basis": "design",
        "situation": "객관식은 선택지 번호를, 주관식은 간결한 답변을 제출해야 했습니다. 올바른 근거를 찾았더라도 모델이 서론이나 불필요한 설명을 덧붙이면 요구한 형식과 달라질 수 있었습니다.",
        "approach": "객관식 프롬프트에는 선택지 번호만, 주관식 프롬프트에는 질문에 필요한 짧은 답변만 작성하도록 명시했습니다. 검색 근거와 질문을 16,384토큰 한도 안에서 조합하고, 유형별로 허용할 내용과 출력 길이를 지정했습니다.",
        "expectation": "문서 검색의 문제와 출력 형식의 문제를 구분하고, 유형별로 답변 형식을 조정하려 했습니다.",
        "outcome": "515개 평가 질문을 객관식·주관식으로 나누어 처리하는 제출 과정을 구성했습니다.",
        "implementation": [
          "객관식은 선택지 번호, 주관식은 짧은 문장으로 출력",
          "16,384토큰 한도 안에서 질문과 근거 문서 구성",
          "역할·제외할 문구·출력 길이를 프롬프트에 명시"
        ],
        "source": {
          "title": "대회 제출 자료",
          "url": "docs/financial-rag.pdf"
        },
        "reason": "근거 검색은 두 유형에 공통으로 필요하지만 최종 출력 규칙은 달랐기 때문에, 검색 과정은 공유하고 답변 프롬프트를 나누었습니다. 이렇게 구성하면 출력 형식을 바꾸기 위해 검색 단계까지 수정할 필요가 없고, 근거 부족과 형식 오류를 따로 확인할 수 있습니다."
      }
    ],
    "flow": [
      {
        "title": "문서 준비",
        "detail": "OCR·정제 후 10,913개 청크 구성"
      },
      {
        "title": "후보 검색",
        "detail": "원래 질문과 증강 질문으로 FAISS 검색"
      },
      {
        "title": "근거 선별",
        "detail": "유사도 필터와 BGE 재평가"
      },
      {
        "title": "답변 생성",
        "detail": "A.X에 유형별 프롬프트 적용"
      }
    ],
    "overviewFigure": "retrieval",
    "figures": [
      {
        "id": "retrieval",
        "kind": "image",
        "image": "assets/project-previews/financial-rag-flow.svg",
        "alt": "질문 증강·FAISS 검색·필터·BGE 리랭킹·답변 생성 흐름",
        "presentation": "diagram",
        "title": "질문에서 최종 답변까지",
        "caption": "FAISS로 후보를 찾은 뒤 질문과 문단을 BGE Cross-Encoder로 다시 평가하는 구조입니다. 대회 제출 자료를 기준으로 정리했습니다.",
        "source": {
          "title": "대회 제출 자료",
          "url": "docs/financial-rag.pdf"
        }
      }
    ],
    "limitations": [
      "전체 순위만으로 리랭커·질문 증강 각각의 효과를 분리할 수 없습니다. 구성요소별 비교가 추가로 필요합니다.",
      "검색 근거를 사용하는 구조가 답변의 최신성이나 사실성을 자동 보장하지는 않습니다."
    ],
    "reflection": "질문 표현마다 FAISS에서 최대 50개 후보를 가져왔습니다. 유사도 기준을 적용하고 중복을 제거한 뒤, 최종 근거를 최대 5개로 좁혀 질문과 함께 16,384토큰 안에 담았습니다.",
    "scopeNote": "리랭커 구성은 대회 제출 자료를 기준으로 설명했습니다. 공개된 src/rag_pipeline.py에는 임시 리랭킹 계산이 포함되어 있어 당시 Cross-Encoder 구현과 차이가 있습니다.",
    "resources": [
      {
        "title": "대회 제출 자료",
        "url": "docs/financial-rag.pdf"
      }
    ],
    "architectureIntro": "문서는 OCR과 정제를 거쳐 검색 인덱스에 미리 저장했습니다. 질문이 들어오면 관련 후보를 검색하고, BGE 리랭커로 근거를 선별한 뒤 A.X에 전달해 답변을 생성합니다.",
    "verification": "515개 평가 질문을 처리하는 제출 과정을 구성했습니다. 최종 순위는 문서 처리·질문 증강·검색·리랭킹·생성을 합친 결과이며, 질문 증강과 리랭커 각각의 효과를 따로 비교한 실험은 없습니다."
  },
  "hansol-2pass": {
    "cardLine": "비슷한 건설 사고 사례 3건을 찾아 VARCO로 정리하고, Qwen으로 재발 방지 대책을 작성했습니다.",
    "lede": "새 사고와 유사한 과거 사례를 검색한 뒤 두 모델에 서로 다른 역할을 맡겼습니다. VARCO가 사례의 핵심을 정리하고 Qwen이 원문과 중간 답변을 함께 읽어 현장 조치를 작성합니다.",
    "ownershipNote": "1인 프로젝트로 유사 사고 사례 검색, VARCO를 이용한 정보 정리, Qwen2.5-14B-Instruct-1M을 이용한 최종 답변 생성을 구성했습니다.",
    "problem": "당시 사용하던 모델의 입력 길이 제한 때문에 사고 정보와 검색 문서를 충분히 함께 넣기 어려웠습니다. 문서를 줄이기만 하면 대응책에 필요한 사고 조건이 빠질 수 있었기 때문에, 관련 정보를 정리하면서도 최종 단계에서 원문을 참고할 수 있는 구조가 필요했습니다.",
    "result": "한솔데코 시즌3 생성 AI 경진대회에서 24팀 중 Private 12위를 기록했습니다.",
    "decisions": [
      {
        "title": "유사 사고 검색과 두 단계 생성",
        "basis": "design",
        "situation": "한 모델에 사고 입력, 검색한 유사 사례, 답변 지침을 모두 넣기에는 입력 길이가 부족했습니다. 검색 문서를 요약하면 길이는 줄일 수 있지만, 빠진 세부 조건을 최종 답변에서 다시 참고하기 어렵습니다.",
        "approach": "ko-sbert·FAISS로 유사한 QA 3개를 검색하고 VARCO-8B로 중간 답변과 관련 내용을 정리했습니다. 이후 사고 입력·검색 문서·중간 결과를 Qwen2.5-14B-Instruct-1M에 함께 전달해 최종 대응책을 생성했습니다.",
        "expectation": "첫 모델은 정보를 정리하고 두 번째 모델은 더 긴 문맥을 받아 대책을 작성하도록 역할을 나누려 했습니다. 요약은 반복 내용을 줄이는 데 사용하되, 요약에서 빠진 조건을 원문 입력과 검색 문서에서 보완할 수 있도록 구성했습니다.",
        "outcome": "유사 사례 검색, VARCO의 정보 정리, Qwen의 최종 대응책 생성으로 이어지는 구성으로 대회에 제출했습니다.",
        "implementation": [
          "jhgan/ko-sbert-nli·LangChain·FAISS로 유사 QA 3개 검색",
          "VARCO-8B로 중간 답변과 관련 내용 요약",
          "사고 입력·검색 문서·중간 결과를 최종 입력으로 결합",
          "Qwen2.5-14B-Instruct-1M으로 재발 방지 대책과 향후 조치 생성"
        ],
        "source": {
          "title": "프로젝트의 2단계 생성 구성",
          "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation/blob/e94b10964c694d13b1594cf41d5d9fe22319a4d8/README.md"
        },
        "reason": "관련 내용을 정리하는 작업과 많은 정보를 입력받는 작업이 모두 필요했기 때문에 두 모델의 역할을 나누었습니다. VARCO는 중간 정보를 정리하고, 긴 입력을 처리할 수 있는 Qwen은 요약과 원문을 함께 받아 대응책을 작성하도록 했습니다. 원문을 함께 넣은 이유는 요약에서 빠진 사고 조건도 최종 모델이 참고할 수 있게 하기 위해서입니다."
      },
      {
        "title": "재발 방지 대책의 출력 범위",
        "basis": "design",
        "situation": "제출에 필요한 내용은 재발 방지 대책과 향후 조치였지만, 생성 모델은 서론이나 배경·원인 분석을 덧붙일 수 있었습니다. 관련 자료를 충분히 읽게 하는 것과 필요한 형식으로 답하게 하는 것은 따로 다뤄야 했습니다.",
        "approach": "최종 프롬프트에 포함할 내용과 제외할 문구를 명시했습니다. 재발 방지 대책과 향후 조치에 집중하고, 서론·배경·원인 분석과 불필요한 도입 문구는 제외하도록 지시했습니다.",
        "expectation": "중간 출력에서는 근거를, 최종 출력에서는 내용과 형식을 확인하도록 점검 대상을 나누려 했습니다.",
        "outcome": "최종 답변의 내용과 형식을 제한하는 지침을 적용했습니다. 해당 출력 지침은 공개된 rag_chain.py에서도 확인할 수 있습니다.",
        "implementation": [
          "서론·배경·원인 분석을 제외하도록 명시",
          "대책과 향후 조치만 출력하도록 지침 구성",
          "Qwen 로더에 8-bit 양자화 적용"
        ],
        "source": {
          "title": "답변 형식 프롬프트",
          "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation/blob/main/src/rag_chain.py"
        },
        "reason": "긴 원문을 입력받더라도 최종 답변까지 길어질 필요는 없었습니다. 그래서 중간 단계에서는 사고와 유사 사례의 정보를 정리하고, 최종 단계에서는 제출에 필요한 대책과 조치만 작성하도록 프롬프트를 나누었습니다."
      }
    ],
    "flow": [
      {
        "title": "사례 검색",
        "detail": "사고 정보로 유사 QA 3개 검색"
      },
      {
        "title": "중간 정보 정리",
        "detail": "VARCO-8B로 관련 내용 요약"
      },
      {
        "title": "최종 입력 구성",
        "detail": "사고 입력·검색 문서·중간 결과 결합"
      },
      {
        "title": "대응책 생성",
        "detail": "Qwen으로 재발 방지 대책과 향후 조치 작성"
      }
    ],
    "overviewFigure": "two-pass",
    "figures": [
      {
        "id": "two-pass",
        "kind": "image",
        "image": "assets/project-previews/hansol-2pass-flow.svg",
        "alt": "사고 입력과 RAG 문서를 VARCO 중간 출력과 함께 Qwen 14B 1M에 전달하는 구조",
        "presentation": "diagram",
        "title": "두 모델의 역할과 최종 입력",
        "caption": "VARCO가 관련 내용을 정리하면 Qwen이 사고 입력·검색 문서·중간 결과를 함께 받아 최종 대응책을 작성하도록 구성했습니다.",
        "source": {
          "title": "프로젝트 구성 설명",
          "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation"
        }
      }
    ],
    "limitations": [
      "1M은 사용 모델의 지원 컨텍스트를 뜻하며 실제 제출 입력이 100만 토큰이었다는 의미는 아닙니다.",
      "두 모델의 품질·지연·메모리를 1-pass와 같은 조건에서 비교한 기록은 없습니다."
    ],
    "reflection": "최종 입력에 사고 원문과 검색한 사례를 남겨 Qwen이 중간 요약에서 빠진 조건도 참조할 수 있게 했습니다. 출력은 재발 방지 대책과 향후 조치에 집중하도록 제한했습니다.",
    "scopeNote": "두 모델을 연결한 설명은 당시 작업 경험을 기준으로 작성했습니다. 현재 공개된 main.py는 첫 모델의 결과를 저장하며, Qwen 로더는 있지만 두 번째 모델을 호출하는 부분까지 연결되어 있지는 않습니다.",
    "resources": [
      {
        "title": "Qwen 14B 1M 모델 설명",
        "url": "https://huggingface.co/Qwen/Qwen2.5-14B-Instruct-1M"
      }
    ],
    "architectureIntro": "유사 사례 3개를 검색한 뒤 VARCO가 관련 내용을 정리합니다. Qwen에는 이 중간 결과와 원래 사고 입력, 검색 문서를 함께 전달해 최종 대응책을 작성하도록 구성했습니다.",
    "verification": "두 모델을 연결한 구성으로 대회에 제출했습니다. 같은 조건에서 한 모델만 사용한 경우와 품질·지연·메모리를 비교한 기록은 없습니다. 모델명의 1M은 지원하는 입력 길이를 뜻하며, 실제 제출 입력이 100만 토큰이었다는 의미는 아닙니다."
  }
}
