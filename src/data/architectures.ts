import type { CaseSource } from './caseStudies'

export type ProjectArchitecture = {
  title: string
  description: string
  basis: string
  note: string
  alt: string
  width: number
  height: number
  sources: CaseSource[]
  focus: { node: string; decision: number; label: string; reason?: string; source?: CaseSource }[]
}

export const architectures: Record<string, ProjectArchitecture> = {
  "legislation-summary": {
    "title": "공문과 의안원문을 한 행으로 연결하는 과정",
    "description": "기한과 부처는 공문에서, 개정 이유는 의안원문에서 읽습니다. 두 결과를 법령안 단위로 묶은 뒤 직제상 업무를 확인해 검토 부서를 추천합니다.",
    "basis": "행정혁신 중간보고 13쪽 · 요약 도우미 v3",
    "note": "소관 업무가 없다고 판단한 경우와 직제 참조 자체를 해석하지 못한 경우를 구분합니다. 후자는 오류 사유를 남겨 담당자가 확인합니다.",
    "alt": "ZIP 판독 여부에 따라 본문 추출과 확인사항 기록으로 나뉩니다. 공문 필드·LLM 요약·공식 부처 정보를 결합하고 직제 근거를 확인해 엑셀을 만듭니다.",
    "width": 1080,
    "height": 736,
    "sources": [
      {
        "title": "처리 흐름 코드",
        "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/law-summary/lawtool.py"
      }
    ],
    "focus": [
      {
        "node": "stage0",
        "decision": 0,
        "label": "문서 판독",
        "reason": "본문을 읽지 못한 파일은 확인사항에 남깁니다. 한 파일의 판독 실패가 같은 묶음에서 읽을 수 있는 문서의 검토를 막지 않도록 합니다."
      },
      {
        "node": "stage1",
        "decision": 0,
        "label": "항목별 추출·요약"
      },
      {
        "node": "stage2",
        "decision": 1,
        "label": "담당 부서 추천"
      }
    ]
  },
  "regulatory-review": {
    "title": "조문 쌍에서 최종 판정과 수정 이력까지",
    "description": "조문 자체의 규제 확률은 BERT가 계산합니다. 이번 개정이 어떤 의무를 바꾸는지는 LLM이 전후 원문과 판단기준을 대조해 판단합니다. 두 결과가 어긋나는 지점에서 담당자가 개입합니다.",
    "basis": "카카오뱅크 포트폴리오 10–11쪽 · 중간보고 27쪽",
    "note": "단독 조문의 기본 분류 경계는 5% 미만과 70% 이상입니다. 개정안 심사에서는 변경 방향을 별도로 검토합니다. 저장된 수정 사유는 다음 심사의 참고 자료이며, RLHF는 후속 계획입니다.",
    "alt": "신구조문 정렬 후 동일 문구는 검토를 생략합니다. 변경 조문에는 BERT와 기준서 기반 LLM을 적용하고 장문·분류 서버 중단 시 원문 심사로 우회합니다. 담당자가 확정한 판정과 수정 사유는 다음 심사에 사용됩니다.",
    "width": 1080,
    "height": 736,
    "sources": [
      {
        "title": "처리 흐름 코드",
        "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawjudge/patches/two_agent_workflow.py"
      },
      {
        "title": "포트폴리오 원본 도식 · 10쪽",
        "url": "assets/mois/regulatory-architecture-reference.png"
      }
    ],
    "focus": [
      {
        "node": "stage0",
        "decision": 0,
        "label": "신구조문 비교"
      },
      {
        "node": "bert",
        "decision": 1,
        "label": "BERT 분류 경계",
        "reason": "단독 조문 기준으로 5% 미만은 미해당, 70% 이상은 해당으로 분류합니다. 5~20%에서는 LLM도 미해당으로 본 경우에만 미해당 의견을 내고, 20~70%에서는 검토를 요청합니다."
      },
      {
        "node": "stage2",
        "decision": 1,
        "label": "변경 방향과 근거 대조"
      },
      {
        "node": "fallback",
        "decision": 1,
        "label": "분류 예외",
        "reason": "장문 입력이나 분류 서버 중단으로 규제 확률을 쓰기 어려우면 원문 전체를 심사 기준서와 대조합니다."
      },
      {
        "node": "history",
        "decision": 1,
        "label": "담당자 피드백",
        "reason": "최종 판정과 수정 사유를 함께 남겨 유사 조문을 검토할 때 이전 담당자의 판단 맥락을 확인합니다."
      }
    ]
  },
  "local-law-lookup": {
    "title": "불완전한 인용에서 현행 본문을 확정하는 과정",
    "description": "법령명의 표기 차이, 공식 원문의 소재, 인용의 모호성은 서로 다른 문제입니다. 표기 교정과 공식 원문 조회를 먼저 수행하고, 후보가 여럿일 때에만 본문을 비교합니다.",
    "basis": "행정혁신 중간보고 47쪽 · LAWGO 조회 정책",
    "note": "LLM 비교에는 실제 후보 본문이 필요합니다. 후보가 없거나 이름·관할을 확인하지 못하면 해당 조항에 미조회 사유를 남기고 같은 행의 나머지 결과는 보존합니다.",
    "alt": "정규식과 BGE로 인용을 점검하고 필요한 표기만 교정합니다. 국가법령정보센터와 ELIS에서 현행 원문을 찾은 뒤 모호한 항·가지조문은 후보 본문 비교를 거쳐 반영하거나 검토로 보냅니다.",
    "width": 1080,
    "height": 736,
    "sources": [
      {
        "title": "처리 흐름 코드",
        "url": "https://github.com/JM-KIMM/mois-legal-ai/blob/adf1486731ceffe5a339769b20781db48e783042/lawgo/pipeline_core.py"
      }
    ],
    "focus": [
      {
        "node": "stage0",
        "decision": 0,
        "label": "인용 구조 해석"
      },
      {
        "node": "stage1",
        "decision": 1,
        "label": "현행 조문 조회"
      },
      {
        "node": "elis",
        "decision": 1,
        "label": "자치법규 보완 조회",
        "reason": "국가법령정보센터에서 자치법규를 특정하지 못하면 ELIS의 공식 목록에서 지역·이름·종류를 확인합니다."
      },
      {
        "node": "cmp",
        "decision": 0,
        "label": "항·가지조문 비교",
        "reason": "제34조 5처럼 모호한 인용은 제34조 제5항과 제34조의5의 본문을 확보해 비교합니다. 명시적으로 적힌 제5항은 그대로 조회합니다."
      }
    ]
  },
  "financial-rag": {
    "title": "문서 구축과 질문 응답을 분리한 RAG",
    "description": "문서를 미리 인덱싱하고, 질문이 들어오면 후보 검색과 정밀 재정렬을 거쳐 답변에 넣을 근거를 고릅니다.",
    "basis": "대회 제출 자료 기준",
    "note": "질문 증강·BGE Cross-Encoder·임계값은 제출 자료에 기록된 구성입니다. 공개 코드의 리랭커는 대체 구현이므로, 이 그림 전체를 공개 코드만으로 재현할 수 있다는 의미는 아닙니다.",
    "sources": [
      {
        "title": "제출 자료 · 검색 및 생성",
        "url": "docs/financial-rag.pdf#page=11"
      },
      {
        "title": "공개 코드 · RAGPipeline",
        "url": "https://github.com/JM-KIMM/RAG-based-Financial-Security-LLM/blob/06263549f0ec9132ebc5234e7491d86128b11db1/src/rag_pipeline.py#L69"
      }
    ],
    "focus": [
      {
        "node": "Fclean",
        "decision": 0,
        "label": "문서 정제"
      },
      {
        "node": "Frank",
        "decision": 1,
        "label": "후보 선별"
      },
      {
        "node": "Fprompt",
        "decision": 2,
        "label": "응답 형식"
      }
    ],
    "alt": "법령·보안 문서를 정제하고 Arctic 임베딩과 FAISS로 인덱싱합니다. 원문과 증강 질문으로 후보를 검색하고 코사인 필터, 중복 제거, BGE 재정렬을 거쳐 최대 5개 근거를 답변 모델에 전달합니다.",
    "width": 978.234375,
    "height": 642.797119140625
  },
  "visionchef": {
    "title": "재료 검색과 도구 실행이 연결된 요리 도우미",
    "description": "보유 재료로 만들 수 있는 레시피를 먼저 고르고, 대화 중 필요한 검색·타이머·단계 이동은 서버가 검증해 실행합니다.",
    "basis": "공개 코드 기준",
    "note": "레시피 검색·대화·도구 호출 경로를 중심으로 그렸습니다. 재료 인식은 /detect, 음성을 변환한 텍스트는 /ask로 들어오며, 서버의 캐시에 재료·검색 결과·대화 이력을 보관합니다.",
    "sources": [
      {
        "title": "재료 필터와 검색 순위",
        "url": "https://github.com/JM-KIMM/VisionChef/blob/868ab37a9c88f9eab6dc179d557a3488b063aa6f/LLM/RAG/rag.py#L136"
      },
      {
        "title": "대화와 도구 호출",
        "url": "https://github.com/JM-KIMM/VisionChef/blob/868ab37a9c88f9eab6dc179d557a3488b063aa6f/Web/Backend/server.py#L1153"
      },
      {
        "title": "도구 이름 검증",
        "url": "https://github.com/JM-KIMM/VisionChef/blob/868ab37a9c88f9eab6dc179d557a3488b063aa6f/Web/Backend/server.py#L281"
      }
    ],
    "focus": [
      {
        "node": "Crag",
        "decision": 0,
        "label": "보유 재료 필터"
      },
      {
        "node": "Cguard",
        "decision": 1,
        "label": "도구 실행 검증"
      },
      {
        "node": "Cfallback",
        "decision": 2,
        "label": "누락된 영상 요청 보완"
      }
    ],
    "alt": "인식하거나 입력한 재료를 정규화하고 ChromaDB 후보를 재료 집합으로 필터링합니다. 질문과 레시피를 A.X 모델에 전달하고, 서버가 도구 호출을 검증한 뒤 실행 결과를 모델로 돌려줍니다. UI에는 답변, 영상과 도구 실행 결과가 반환됩니다.",
    "width": 1107.3359375,
    "height": 876.576171875
  },
  "cj-logistics-3d-box": {
    "title": "공통 관측에서 수량과 크기로 갈라지는 추론",
    "description": "박스와 레일을 함께 관측한 뒤 수량과 크기를 서로 다른 특징·회귀 모델로 추정하고, 마지막에 두 결과를 맞춥니다.",
    "basis": "공개 코드 기준",
    "note": "점선은 학습 후 저장한 모델의 로딩 경로입니다. 실제 추론은 main.py와 로컬 ONNX 모델로 실행됩니다.",
    "sources": [
      {
        "title": "영상 처리와 결과 조립",
        "url": "https://github.com/JM-KIMM/CJ-Challenge-CCTV/blob/8be855b032515e3c8bb8497e6c76f81b91fcc643/main.py#L687"
      },
      {
        "title": "레일 기반 단위 변환",
        "url": "https://github.com/JM-KIMM/CJ-Challenge-CCTV/blob/8be855b032515e3c8bb8497e6c76f81b91fcc643/main.py#L374"
      },
      {
        "title": "수량·크기 모델 구조",
        "url": "https://github.com/JM-KIMM/CJ-Challenge-CCTV/blob/8be855b032515e3c8bb8497e6c76f81b91fcc643/README.md"
      }
    ],
    "focus": [
      {
        "node": "Jtrain",
        "decision": 0,
        "label": "직접 만든 학습 라벨"
      },
      {
        "node": "Jscale",
        "decision": 1,
        "label": "원근과 가림 분리"
      },
      {
        "node": "Jsize",
        "decision": 2,
        "label": "크기 모델과 실행 환경"
      }
    ],
    "alt": "직접 라벨링한 데이터로 학습한 ONNX 모델이 CCTV 박스·레일 윤곽과 꼭짓점을 추정합니다. 62.3cm 레일로 단위를 보정하고 추적합니다. 31차원 특징의 수량 모델과 27차원 특징의 크기 모델 결과를 합쳐 JSON을 만듭니다.",
    "width": 1073.390625,
    "height": 770.4962768554688
  },
  "inha-world-model": {
    "title": "액션 조건을 학습해 미래 영상을 생성하는 구조",
    "description": "영상과 관절 명령의 시간축을 맞추고 LoRA·액션 임베더를 학습합니다. 추론에서는 첫 프레임을 고정한 채 미래 프레임을 생성합니다.",
    "basis": "공개 코드 · 최종 해법 기준",
    "note": "점선은 학습된 가중치를 추론에 로드하는 연결입니다. 오토가이던스는 같은 모델에서 LoRA를 켠 예측과 끈 예측을 사용합니다.",
    "sources": [
      {
        "title": "최종 구조·학습·추론",
        "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/2e8640fb587c3df1889547ed3bc1c1b07251740d/SOLUTION.md"
      },
      {
        "title": "학습 코드",
        "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/2e8640fb587c3df1889547ed3bc1c1b07251740d/cosmos/train/train_lora.py#L192"
      },
      {
        "title": "추론 진입점",
        "url": "https://github.com/JM-KIMM/inha_worldmodel/blob/2e8640fb587c3df1889547ed3bc1c1b07251740d/cosmos/train/generate_eval.py#L97"
      }
    ],
    "focus": [
      {
        "node": "Iaction",
        "decision": 0,
        "label": "액션 시간축 정렬"
      },
      {
        "node": "Ickpt",
        "decision": 1,
        "label": "체크포인트 선택"
      },
      {
        "node": "Isample",
        "decision": 3,
        "label": "가이던스와 추론 횟수"
      }
    ],
    "alt": "학습 영상의 VAE 잠재값을 사전 계산하고 Cosmos 본체는 동결한 채 액션 임베더와 LoRA를 학습합니다. 최종 체크포인트를 로드한 모델이 첫 이미지와 정규화한 16×6 액션을 조건으로 30스텝 추론한 뒤 16프레임 MP4를 생성합니다.",
    "width": 1099.97802734375,
    "height": 735.2371215820312
  },
  "undergraduate-research-smishing": {
    "title": "정답 라벨과 설명 데이터를 구분한 연구 흐름",
    "description": "문자의 정답 라벨과 GPT-4o가 만든 설명을 구분해 학습 데이터를 구성하고, 분류 성능과 설명 출력을 각각 확인합니다.",
    "basis": "논문 기준 · 학습 코드 미공개",
    "note": "공개 저장소에는 데이터셋과 연구 소개가 있어 논문에 제시된 실험 절차를 그렸습니다. 이 도식은 후속 서비스의 서버 배치도가 아닙니다.",
    "sources": [
      {
        "title": "데이터 구성과 설명 생성",
        "url": "docs/smishing-paper.pdf#page=2"
      },
      {
        "title": "학습과 벤치마크",
        "url": "docs/smishing-paper.pdf#page=4"
      },
      {
        "title": "공개 연구 소개",
        "url": "https://github.com/JM-KIMM/K-smishing_Introduce/blob/adf371cc09bd5055b1f9d1d24110c64f38fb31f9/README.md"
      }
    ],
    "focus": [
      {
        "node": "Sdata",
        "decision": 0,
        "label": "문맥을 비교할 데이터"
      },
      {
        "node": "Sexp",
        "decision": 1,
        "label": "설명 데이터의 역할"
      },
      {
        "node": "Seval",
        "decision": 2,
        "label": "성능과 설명의 분리"
      }
    ],
    "alt": "스미싱 사례와 정상 문자를 모아 정답 라벨이 있는 데이터셋을 만들고 GPT-4o로 별도의 설명 데이터를 생성합니다. 분류 모델과 설명 학습 EXAONE, 제로샷 모델을 평가해 Accuracy와 Macro F1, 설명 출력을 확인합니다.",
    "width": 991.7734375,
    "height": 863.837646484375
  },
  "seongnam-xai": {
    "title": "지표 산출과 LLM 해설을 분리한 상권 지도",
    "description": "분석 노트북에서 지표와 군집을 산출하고, 웹 화면이 선택한 행정동의 수치를 묶어 로컬 모델에 해설을 요청합니다.",
    "basis": "공개 코드 기준",
    "note": "지표 산출은 분석 노트북에서, 선택 행정동의 해설용 JSON 구성은 프런트엔드에서 수행합니다. 서버는 JSON을 프롬프트에 넣어 로컬 모델을 호출합니다.",
    "sources": [
      {
        "title": "전처리·가중치·군집 분석",
        "url": "https://github.com/JM-KIMM/seongnam/blob/d13bc846a95a9324485e1eb01d99768515d19ae4/analysis/notebooks/02_commercial_area_clustering.ipynb"
      },
      {
        "title": "화면에서 해설 근거 구성",
        "url": "https://github.com/JM-KIMM/seongnam/blob/d13bc846a95a9324485e1eb01d99768515d19ae4/static/app.js#L1148"
      },
      {
        "title": "해설 프롬프트와 로컬 모델",
        "url": "https://github.com/JM-KIMM/seongnam/blob/d13bc846a95a9324485e1eb01d99768515d19ae4/server.py#L237"
      }
    ],
    "focus": [
      {
        "node": "Ederive",
        "decision": 0,
        "label": "지역별 비교 단위"
      },
      {
        "node": "Eweight",
        "decision": 1,
        "label": "가중치 선택"
      },
      {
        "node": "Epayload",
        "decision": 2,
        "label": "수치와 해설 분리"
      }
    ],
    "alt": "행정동별 원천 데이터를 파생지표로 변환하고 표준화한 뒤 PCA 가중치와 K-means 결과를 CSV로 저장합니다. FastAPI가 CSV와 GeoJSON을 제공하고 웹 화면이 선택 지역의 근거 JSON을 만들어 A.X 모델의 해설을 요청합니다.",
    "width": 1101.21875,
    "height": 639.1397705078125
  },
  "hansol-2pass": {
    "title": "검색 근거를 유지하는 2단계 생성 구성",
    "description": "공개 코드에서 확인되는 검색·1차 생성과, 프로젝트 기록에 설명된 2차 정리 단계를 구분했습니다.",
    "basis": "공개 실행 코드 + 프로젝트 기록",
    "note": "실선은 공개 main.py의 실행 경로입니다. 점선과 점선 테두리는 README·프로젝트 기록의 2차 생성 구성으로, Qwen 로더는 있지만 main.py에서 호출하지 않습니다. PDF 인덱싱 함수도 현재 QA 검색 경로와 연결돼 있지 않습니다.",
    "sources": [
      {
        "title": "공개 실행 경로",
        "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation/blob/e94b10964c694d13b1594cf41d5d9fe22319a4d8/main.py#L10"
      },
      {
        "title": "QA 검색 · 상위 3개",
        "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation/blob/e94b10964c694d13b1594cf41d5d9fe22319a4d8/src/vector_store.py#L76"
      },
      {
        "title": "2차 모델 로더",
        "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation/blob/e94b10964c694d13b1594cf41d5d9fe22319a4d8/src/model_loader.py#L50"
      },
      {
        "title": "2-Pass 구성 설명",
        "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation/blob/e94b10964c694d13b1594cf41d5d9fe22319a4d8/README.md"
      }
    ],
    "focus": [
      {
        "node": "Hsearch",
        "decision": 0,
        "label": "유사 사례 검색",
        "reason": "사고 조건과 관련된 사례를 답변에 참고할 수 있도록 학습 QA를 벡터화하고 상위 3개를 검색합니다. 공개 실행 코드에서는 PDF 검색 함수와 구분되는 QA 전용 검색 경로를 사용합니다.",
        "source": {
          "title": "QA 검색 구현",
          "url": "https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation/blob/e94b10964c694d13b1594cf41d5d9fe22319a4d8/src/vector_store.py#L76"
        }
      },
      {
        "node": "Hqwen",
        "decision": 0,
        "label": "2차 입력에 원문 유지"
      },
      {
        "node": "Hfirst",
        "decision": 1,
        "label": "대책 중심 출력"
      }
    ],
    "alt": "학습 QA를 FAISS로 임베딩하고 사고 질문으로 상위 3개 문서를 검색해 VARCO 8B가 답변을 만듭니다. 공개 코드는 이 결과를 CSV로 저장합니다. 점선은 원문·검색 근거·1차 답변을 Qwen에 다시 넣는 프로젝트 기록의 2차 생성 구성입니다.",
    "width": 1020.546875,
    "height": 645.2218017578125
  }
}
