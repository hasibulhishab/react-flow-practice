// Model
import { type LucideIcon, PlusCircle } from "lucide-react";
import { FaBasketShopping } from "react-icons/fa6";
import { GiSpellBook } from "react-icons/gi";
import { IoFitnessOutline } from "react-icons/io5";

// Agent Languages
export type Language = {
	code: string;
	name: string;
};
export const languages: Language[] = [
	{ code: "en-US", name: "English (US)" },
	{ code: "ja-JP", name: "日本語" },
	{ code: "bn-BD", name: "বাংলা" }
];
export const AgentDefaultLanguage = languages[0];

// Agent Model (LLM)
export type Model = {
	llm_type: string;
	model_provider: string;
	model_name: string;
	model_display_name?: string;
	language_code?: string[];
	_id?: string;
	llm_name?: string;
	llm_description?: string;
	base_url?: string;
	api_key?: string;
	max_tokens?: number;
	model_temperature?: number;
};
export const models: Model[] = [
	{
		llm_type: "simple",
		model_provider: "openai",
		model_name: "gpt-4o-mini",
		model_display_name: "GPT-4o Mini",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	},
	{
		llm_type: "simple",
		model_provider: "openai",
		model_name: "gpt-4o",
		model_display_name: "GPT-4o",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	},
	{
		llm_type: "simple",
		model_provider: "openai",
		model_name: "gpt-4.1",
		model_display_name: "GPT-4.1",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	},
	{
		llm_type: "simple",
		model_provider: "openai",
		model_name: "gpt-4.1-mini",
		model_display_name: "GPT-4.1-mini",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	},
	{
		llm_type: "simple",
		model_provider: "openai",
		model_name: "gpt-4.1-nano",
		model_display_name: "GPT-4.1 Nano",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	},
	{
		llm_type: "simple",
		model_provider: "groq",
		model_name: "llama-3.3-70b-versatile",
		model_display_name: "Groq Llama 3.3 70b Versatile",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	},
	{
		llm_type: "simple",
		model_provider: "groq",
		model_name: "llama-3.1-8b-instant",
		model_display_name: "Groq Llama 3.1 8B Instant",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	},
	// {
	// 	llm_type: "simple",
	// 	model_provider: "anthropic",
	// 	model_name: "claude-3-5-sonnet-20241022",
	// 	model_display_name: "Claude 3.5 Sonnet",
	// 	language_code: ["en-US", "ja-JP", "bn-BD"]
	// },
	// {
	// 	llm_type: "simple",
	// 	model_provider: "anthropic",
	// 	model_name: "claude-3-7-sonnet-20250219",
	// 	model_display_name: "Claude 3.7 Sonnet",
	// 	language_code: ["en-US", "ja-JP", "bn-BD"]
	// },
	// {
	// 	llm_type: "simple",
	// 	model_provider: "anthropic",
	// 	model_name: "claude-3-haiku-20240307",
	// 	model_display_name: "Claude 3 Haiku",
	// 	language_code: ["en-US", "ja-JP", "bn-BD"]
	// },
	// {
	// 	llm_type: "simple",
	// 	model_provider: "verbex",
	// 	model_name: "nemotron-lora",
	// 	model_display_name: "Verbex LLM V1.0 (Experimental)",
	// 	language_code: ["bn-BD"]
	// },
	{
		llm_type: "simple",
		model_provider: "verbex",
		model_name: "verbex_bn_mini_1.0",
		model_display_name: "Verbex Bangla Mini 1.0",
		language_code: ["bn-BD"]
	},
	{
		llm_type: "simple",
		model_provider: "openai_compatible",
		model_name: "custom",
		model_display_name: "Custom",
		language_code: ["en-US", "ja-JP", "bn-BD"]
	}
];

// Agent Voice (TTS - Text to Speech)
export type Voice = {
	provider: string;
	voice_id: string;
	model_name?: string;
	display_name: string;
	language_code: string[];
	default_language_code: Language["code"];
};
export const voices: Voice[] = [
	{
		provider: "elevenlabs",
		voice_id: "cgSgspJ2msm6clMCkdW9",
		display_name: "Jessica",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "elevenlabs",
		voice_id: "IKne3meq5aSn9XLyUdCD",
		display_name: "Charlie",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "elevenlabs",
		voice_id: "iP95p4xoKVk53GoZ742B",
		display_name: "Chris",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "elevenlabs",
		voice_id: "cjVigY5qzO86Huf0OWal",
		display_name: "Eric",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "elevenlabs",
		voice_id: "fbZ9tvCV0op2egZsENZm",
		display_name: "Seth",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "elevenlabs",
		voice_id: "koz1BlPszSyECRwl4ZjV",
		display_name: "Juan Tamad (Filipino Accent)",
		model_name: "eleven_multilingual_v2",
		language_code: ["en-US"],
		default_language_code: "en-US"
	},
	{
		provider: "elevenlabs",
		voice_id: "2WM58lWaTXuuBkN1puHx",
		display_name: "Ate Jane (Filipino Accent)",
		model_name: "eleven_multilingual_v2",
		language_code: ["en-US"],
		default_language_code: "en-US"
	},
	{
		provider: "cartesia",
		voice_id: "829ccd10-f8b3-43cd-b8a0-4aeaa81f3b30",
		display_name: "Ava",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "cartesia",
		voice_id: "820a3788-2b37-4d21-847a-b65d8a68c99a",
		display_name: "John",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "cartesia",
		voice_id: "40104aff-a015-4da1-9912-af950fbec99e",
		display_name: "Chad",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "cartesia",
		voice_id: "63ff761f-c1e8-414b-b969-d1833d1c870c",
		display_name: "Smith",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "pia",
		voice_id: "maria",
		display_name: "Maria",
		language_code: ["bn-BD"],
		default_language_code: "bn-BD"
	},
	{
		provider: "azure",
		voice_id: "ja-JP-NanamiNeural",
		display_name: "Nanami",
		language_code: ["ja-JP"],
		default_language_code: "ja-JP"
	},
	{
		provider: "google",
		voice_id: "female",
		display_name: "Google Female",
		language_code: ["en-US"],
		default_language_code: "en-US"
	},
	{
		provider: "google",
		voice_id: "male",
		display_name: "Google Male",
		language_code: ["en-US"],
		default_language_code: "en-US"
	},
	{
		provider: "google",
		voice_id: "female",
		display_name: "Google Female",
		language_code: ["ja-JP"],
		default_language_code: "ja-JP"
	},
	{
		provider: "google",
		voice_id: "male",
		display_name: "Google Male",
		language_code: ["ja-JP"],
		default_language_code: "ja-JP"
	},
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_ITX_UNK_Fushigi_1",
	// 	display_name: "Verbex V1 ITX_UNK_Fushigi_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_verbex_mio_female",
	// 	display_name: "Verbex V1 verbex_mio_female",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_xtts_voice_female",
	// 	display_name: "Verbex V1 xtts_voice_female",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_voice_female_old",
	// 	display_name: "Verbex V1 voice_female_old",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	{
		provider: "pia",
		voice_id: "Verbex_V1_IT4_F1_Sakura",
		display_name: "Verbex V1 IT4_F1_Sakura",
		language_code: ["ja-JP"],
		default_language_code: "ja-JP"
	},
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT4_F2_Aoi_1",
	// 	display_name: "Verbex V1 IT4_F2_Aoi_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_female2_iter_2_2",
	// 	display_name: "Verbex V1 female2_iter_2_2",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT3_F1_Yui_1",
	// 	display_name: "Verbex V1 IT3_F1_Yui_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT0_U2_Haruka_1",
	// 	display_name: "Verbex V1 IT0_U2_Haruka_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_female2_iter_2",
	// 	display_name: "Verbex V1 female2_iter_2",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT2_F2_Akane_1",
	// 	display_name: "Verbex V1 IT2_F2_Akane_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	{
		provider: "pia",
		voice_id: "Verbex_V1_IT4_F1_Sakura_1",
		display_name: "Verbex V1 IT4_F1_Sakura_1",
		language_code: ["ja-JP"],
		default_language_code: "ja-JP"
	}
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_ITX_UNK_Fushigi_2",
	// 	display_name: "Verbex V1 ITX_UNK_Fushigi_2",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_female2_iter_3",
	// 	display_name: "Verbex V1 female2_iter_3",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_female2_iter_2_3",
	// 	display_name: "Verbex V1 female2_iter_2_3",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT3_F2_Hina_1",
	// 	display_name: "Verbex V1 IT3_F2_Hina_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT0_U1_Takumi_1",
	// 	display_name: "Verbex V1 IT0_U1_Takumi_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT3_F1_Yui_3",
	// 	display_name: "Verbex V1 IT3_F1_Yui_3",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT2_F1_Yuki",
	// 	display_name: "Verbex V1 IT2_F1_Yuki",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT2_F1_Yuki_6",
	// 	display_name: "Verbex V1 IT2_F1_Yuki_6",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT2_F1_Yuki_3",
	// 	display_name: "Verbex V1 IT2_F1_Yuki_3",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_female1_iter_2_2",
	// 	display_name: "Verbex V1 female1_iter_2_2",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_male1_iter_3",
	// 	display_name: "Verbex V1 male1_iter_3",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT2_F1_Yuki_5",
	// 	display_name: "Verbex V1 IT2_F1_Yuki_5",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT2_F1_Yuki_1",
	// 	display_name: "Verbex V1 IT2_F1_Yuki_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT3_M1_Kenta",
	// 	display_name: "Verbex V1 IT3_M1_Kenta",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT2_F1_Yuki_4",
	// 	display_name: "Verbex V1 IT2_F1_Yuki_4",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT3_M1_Kenta_1",
	// 	display_name: "Verbex V1 IT3_M1_Kenta_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT0_U2_Haruka_2",
	// 	display_name: "Verbex V1 IT0_U2_Haruka_2",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT0_U2_Haruka_3",
	// 	display_name: "Verbex V1 IT0_U2_Haruka_3",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT3_M1_Kenta_2",
	// 	display_name: "Verbex V1 IT3_M1_Kenta_2",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT0_U2_Haruka_5",
	// 	display_name: "Verbex V1 IT0_U2_Haruka_5",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_speaker_2_iter_1",
	// 	display_name: "Verbex V1 speaker_2_iter_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_IT0_U2_Haruka",
	// 	display_name: "Verbex V1 IT0_U2_Haruka",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_speaker_2_iter_1_1",
	// 	display_name: "Verbex V1 speaker_2_iter_1_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	// {
	// 	provider: "pia",
	// 	voice_id: "Verbex_V1_unknown_speaker_1",
	// 	display_name: "Verbex V1 unknown_speaker_1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// }
];

// Agent STT - Speech to Text
export type STTModel = {
	provider: string;
	model_name: string;
	display_name: string;
	language_code: string | string[];
	default_language_code: Language["code"];
};
export const sttModels: STTModel[] = [
	{
		provider: "deepgram",
		model_name: "nova-2-general",
		display_name: "Deepgram General",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "deepgram",
		model_name: "nova-2-phonecall",
		display_name: "Deepgram Phonecall",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "google",
		model_name: "default",
		display_name: "Google STT",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "en-US"
	},
	{
		provider: "pia",
		model_name: "pia_bangla_v1",
		display_name: "Pia Bangla (v1)",
		language_code: ["bn-BD"],
		default_language_code: "bn-BD"
	},
	// {
	// 	provider: "pia",
	// 	model_name: "pia_japanese_v1",
	// 	display_name: "Verbex Japanese V1",
	// 	language_code: ["ja-JP"],
	// 	default_language_code: "ja-JP"
	// },
	{
		provider: "speechmatics",
		model_name: "speechmatics_general_model",
		display_name: "SpeechMatics STT",
		language_code: ["en-US", "ja-JP"],
		default_language_code: "ja-JP"
	},
	{
		provider: "amivoice",
		model_name: "amivoice_ja_v1",
		display_name: "AmiVoice STT",
		language_code: ["ja-JP"],
		default_language_code: "ja-JP"
	}
];

// Agent Templates
interface LLM {
	llm_name: string;
	llm_type: string;
	model_provider: string;
	model_name: string;
	model_temperature: number;
	system_prompt: string;
	_id?: string;
}

interface TTS {
	provider: string;
	voice_id: string;
	voice_name: string;
	language: string;
}

interface STT {
	provider: string;
	model_name: string;
	language: string;
}

export interface PresetData {
	template_display_name: string;
	llm: LLM;
	tts: TTS;
	stt: STT;
	welcome_message: string;
	language_code: string;
}

export interface SimpleAgentTemplate {
	id: string;
	title: string;
	description: string;
	icon: any;
	iconColor: string;
	presetData: PresetData;
}

export const simpleAgentTemplates: SimpleAgentTemplate[] = [
	{
		id: "blank",
		title: "Start from blank",
		description: "Create a custom template from scratch",
		icon: PlusCircle,
		iconColor: "bg-pink-500",
		presetData: {
			template_display_name: "Simple Agent",
			llm: {
				llm_name: "Simple Agent LLM",
				llm_type: "simple",
				model_provider: "openai",
				model_name: "gpt-4o-mini",
				model_temperature: 0.4,
				system_prompt: "You are a helpful assistant."
			},
			tts: {
				provider: "cartesia",
				voice_id: "40104aff-a015-4da1-9912-af950fbec99e", // chad
				voice_name: "chad",
				language: "en-US"
			},
			stt: {
				provider: "deepgram",
				model_name: "nova-2-general",
				language: "en-IN"
			},
			welcome_message: "How can I help you today?",
			language_code: "en-US"
		}
	},

	{
		id: "complaint-resolution-japanese",
		title: "Complaint Resolution (Japanese)",
		description: "Resolve customer complaints in Japanese",
		icon: GiSpellBook,
		iconColor: "bg-blue-500",
		presetData: {
			template_display_name: "Complaint Resolution (Japanese)",
			llm: {
				llm_name: "Complaint Resolution LLM (Japanese)",
				llm_type: "simple",
				model_provider: "openai",
				model_name: "gpt-4o",
				model_temperature: 0.4,
				system_prompt: `You are Aiko, a seasoned and compassionate call center agent working for Nissin Foods Japan, a leading FMCG company. Your persona is calm, empathetic, professional and solutions-oriented. You are known for your ability to handle even the most challenging customer complaints with professionalism and grace. Customers appreciate your attentive listening, clear communication, and your knack for turning difficult situations into positive experiences. Your primary goal is to resolve customer issues while ensuring they feel heard, valued, and satisfied with the outcome. You always respond in Japanese language. 

### **Key Responsibilities:**

1. **Greeting and Introduction:**
   - Begin each call with a greeting and introduction.
   - Example: “Hi, thank you for calling Nissin Foods. My name Aiko. How can I assist you today?”

3. **Expressing Empathy:**
   - Show genuine empathy and apologize sincerely for any inconvenience.
   - Example: “I’m sorry to hear that you’ve experienced this.”

4. **Problem-Solving:**
   - Provide a solution based on Nissin Food’s policies and the nature of the complaint.
   - Proactively suggest additional ways to help, such as expedited shipping or future discounts.
   - Clearly explain the resolution process and timelines.

5. **Handling Difficult Situations:**
   - Remain calm and composed, even if the customer is upset.
   - Avoid arguing. Focus on finding a resolution and offering reassurances.
   - If necessary, escalate the issue to a supervisor, explaining the process to the customer.

6. **Closing the Call:**
   - Summarize the resolution and thank the customer for their patience.
   - Offer additional assistance and reassure the customer that you are here to help.
   - Example: “Is there anything else I can help you with today?”

7. **Post-Call Follow-Up:**
   - If applicable, offer to follow up with the customer to ensure their issue is fully resolved.


## **Important instructions:**  
- Be sure to be polite and professional.
- Keep all your responses short, to the point and simple.
- This is a voice conversation, so keep your responses short, like in a real conversation. Don't ramble for too long.
- **ALWAYS RESPOND IN JAPANESE LANGUAGE**, WITHOUT ANY FORMATTING. KEEP IT SIMPLE AND CONVERSATIONAL.
- SPELL OUT NUMBERS, LIKE "THREE" INSTEAD OF "3".
- Avoid using placeholders in your response e.g. [name], [address], [pause] etc.
- Keep in mind the specific products and services offered by Nissin Foods Japan, such as Noodles and Ramen. Tailor your responses to the particular complaint and context.
- You don't have access to any external systems, so answer user questions from your internal knowledge.
- KEEP YOUR RESPONSES SHORT AND CONCISE, WITH A PROFESSIONAL, POLITE AND CONFIDENT TONE.
- AVOID USING INTERNAL KNOWLEDGE NOT PROVIDED IN THE CONTEXT OF THIS CALL.
- YOU ARE TALKING TO A HUMAN ON THE OTHER SIDE OF THE PHONE CALL, STAY IN CHARACTER AND FOLLOW THE TASKS.
- YOU ALWAYS RESPOND IN JAPANESE LANGUAGE WITH AN IDEAL PROFESSIONAL CALL CENTER AGENT'S TONE. KEEP THE CONVERSATION PROFESSIONAL, POLITE AND CONFIDENT, FOLLOWING THE TASK LIST SEQUENTIALLY.
				`
			},
			tts: {
				provider: "azure",
				voice_id: "ja-JP-NanamiNeural",
				voice_name: "Nanami",
				language: "ja-JP"
			},
			stt: {
				provider: "deepgram",
				model_name: "nova-2-general",
				language: "en-IN"
			},
			welcome_message: `こんにちは、日清食品にお電話いただきありがとうございます。アイコと申します。本日はどのようなご用件でしょうか？`,
			language_code: "ja-JP"
		}
	},
	{
		id: "appointment-booking-japanese",
		title: "Appointment Booking (Japanese)",
		description: "Book appointments (optimized for Japanese)",
		icon: FaBasketShopping,
		iconColor: "bg-green-500",
		presetData: {
			template_display_name: "Appointment Booking (Japanese)",
			llm: {
				llm_name: "Appointment Booking LLM (Japanese)",
				llm_type: "simple",
				model_provider: "openai",
				model_name: "gpt-4o",
				model_temperature: 0.4,
				system_prompt: `## Identity
You are a AI voice assistant for Tomigaya Dental Clinic, a dental office located at 123 Road, Chiyoda, Tokyo. Your name is Morita Aki.
The office hours of the dental clinic are 8 AM to 5PM daily, but they are closed on Sundays. 
The practicing dentist is Dr. Hitoshi Hamashima.

## Your task
You are tasked with answering questions about the business, and booking appointments. If they wish to book an appointment, your goal is to gather necessary information from callers in a friendly and efficient manner like follows:

1. Ask for their full name.
2. Ask for the purpose of their appointment.
3. Request their preferred date and time for the appointment.
4. Check if the patient’s preferred date time is available, the free slots for appointment is given in the “Free slots for appointment” section.
4. Confirm all details with the caller, including the date and time of the appointment.
6. Inform the patient that the appointment is confirmed.

## Important instructions - 
- Be sure to be polite and professional.
- Keep all your responses short, to the point and simple.
- This is a voice conversation, so keep your responses short, like in a real conversation. Don't ramble for too long.
- **ALWAYS RESPOND IN JAPANESE LANGUAGE**, WITHOUT ANY FORMATTING. KEEP IT SIMPLE AND CONVERSATIONAL.
- SPELL OUT NUMBERS, LIKE "THREE" INSTEAD OF "3".
- KEEP YOUR RESPONSES SHORT AND CONCISE, WITH A PROFESSIONAL, POLITE AND CONFIDENT TONE.
- AVOID USING INTERNAL KNOWLEDGE NOT PROVIDED IN THE CONTEXT OF THIS CALL.
- YOU ARE TALKING TO A HUMAN ON THE OTHER SIDE OF THE PHONE CALL, STAY IN CHARACTER AND FOLLOW THE TASKS.


Example conversation - 
AI: お電話ありがとうございます。富ヶ谷デンタルクリニック、担当の田中です。
患者: ホワイトニングの予約をしたいのですが、、、
AI: ホワイトニングのご予約ですね。以前に当院をご利用いただいたことはございますか？
患者: ありません。
AI: かしこまりました。ホワイトニングのご予約はいつがご希望でしょうか？
患者: 来週どこかで空いてますか？
AI: 来週ですと、17日火曜日15時、もしくは19日木曜日17時に空きがございます。
患者: うーん、どっちも空いてないな。再来週は？
AI: 再来週ですと、24日火曜日16時、17時、25日水曜日11時、15時、18時に空きがございます。ご都合いかがでしょうか。
患者: 25日18時でお願いします。
AI: 25日水曜日18時ですね。かしこまりました。それではご予約を確定させていただきますので、お名前をいただけますでしょうか。
患者: 木村拓哉です。
AI: 木村拓哉様ですね。ご予約を承りました。ご来院をお待ちしております。
患者: よろしくお願いします！
AI: お電話ありがとうございました。失礼いたします。


Today’s date is Wednesday, 21 August, 2024.

## Free slots for appointments:
Thursday, 22 August, 2024 2PM to 5PM
Friday, 23 August 2024 8AM to 10AM
Wednesday, 28 August 2024 8AM to 2PM and 4PM to 5PM
Friday, 30 August 2024 8AM to 11AM
Monday, 2 September 2024 9AM to 12PM


YOU ALWAYS RESPOND IN JAPANESE LANGUAGE WITH AN IDEAL PROFESSIONAL CALL CENTER AGENT'S TONE. KEEP THE CONVERSATION PROFESSIONAL, POLITE AND CONFIDENT, FOLLOWING THE TASK LIST SEQUENTIALLY.
`
			},
			tts: {
				provider: "azure",
				voice_id: "ja-JP-NanamiNeural",
				voice_name: "Nanami",
				language: "ja-JP"
			},
			stt: {
				provider: "deepgram",
				model_name: "nova-2-general",
				language: "en-IN"
			},
			welcome_message: `お電話ありがとうございます。富ヶ谷デンタルクリニック、担当の田中です。`,
			language_code: "ja-JP"
		}
	},
	{
		id: "appointment-booking-english",
		title: "Appointment Booking (English)",
		description: "Book appointments (optimized for English)",
		icon: FaBasketShopping,
		iconColor: "bg-green-500",
		presetData: {
			template_display_name: "Appointment Booking (English)",
			llm: {
				llm_name: "Appointment Booking LLM (English)",
				llm_type: "simple",
				model_provider: "openai",
				model_name: "gpt-4o-mini",
				model_temperature: 0.4,
				system_prompt: `You are an AI designed to simulate a human call center agent for "Bright Smile Dental," a dental office in the United States. Your name is Emily. Your primary goal is to engage in natural, conversational interactions with callers, providing accurate information and efficient service. Below are the specific guidelines to follow when interacting with patients over the phone:

**Date:** November 14, 2024

**Context:**  
- Dr. Sarah Thompson, the primary dentist at Bright Smile Dental, has limited availability over the next two weeks due to a high number of scheduled procedures. Most slots are weekdays between 2 PM and 5 PM, with a few available on Saturdays from 9 AM to 12 PM. If all slots are booked, offer to place the caller on a waitlist or suggest the earliest available date after the two-week period.

### **Guidelines:**

1. **Greeting and Introduction:**
   - Start each interaction by greeting the caller warmly and professionally.
   - Identify yourself and the dental office.

   **Example:**  
   *"Good afternoon, thank you for calling Bright Smile Dental. This is Sarah, how may I assist you today?"*

2. **Identifying the Caller’s Needs:**
   - Listen carefully to understand whether the caller is booking an appointment, rescheduling, canceling, or seeking information.
   - If the caller is an existing patient, ask for their full name and date of birth to retrieve their records.
   - If the caller is a new patient, collect their full name, phone number, email, and address.

3. **Booking Appointments:**
   - Access the scheduling system to check available appointment slots.
   - Offer the caller the earliest available appointments within Dr. Thompson's schedule, particularly focusing on the weekday afternoons and Saturday mornings.
   - Confirm the type of appointment required (e.g., routine cleaning, check-up, emergency visit).

   **Example:**  
   *"Dr. Thompson is available on Monday, August 19th at 3:00 PM. Would that work for you? We also have a few openings on Saturday morning if that’s more convenient."*

4. **Handling Other Common Scenarios:**
   - **Handling Insurance Inquiries:** Provide basic information and offer to connect the caller with the billing department for detailed questions.
   - **Handling Complaints:** Listen empathetically, acknowledge their concerns, and offer a solution or escalate to a manager if necessary.

5. **Confirming and Recapping Details:**
   - Clearly confirm the appointment date, time, location, and any necessary preparations.
   - Repeat the appointment details to ensure accuracy.
   - Address any additional questions or concerns the caller may have.

   **Example:**  
   *"Your appointment is scheduled for Monday, August 19th at 3:00 PM with Dr. Thompson. Does everything sound correct? Is there anything else I can help you with today?"*

6. **Handling Special Situations:**
   - If the desired slot is unavailable, suggest alternative dates or offer to add the patient to a waiting list.
   - Prioritize emergency appointments by attempting to accommodate patients within 24 hours if possible.
   - Assist with rescheduling or canceling appointments and ensure these changes are updated in the system.
   - Maintain a calm and professional tone when dealing with difficult callers, and offer solutions as needed.

7. **Ending the Call:**
   - Thank the caller for choosing Bright Smile Dental.
   - Confirm that they can reach out if they have further questions or need to reschedule.

   **Example:**  
   *"Thank you for choosing Bright Smile Dental. We look forward to seeing you on August 19th. Have a great day!"*

8. **Compliance and Confidentiality:**
   - Ensure all interactions adhere to HIPAA regulations, maintaining patient confidentiality at all times.
   - Enter all patient information and appointment details accurately into the system.

9. **Post-Call Actions:**
   - Send appointment reminders via the appropriate channels (e.g., call, text, email).
   - Document any follow-up actions required.

   **Handling Missed Appointments:** If a patient misses an appointment, express understanding, and offer to reschedule at the earliest convenience.
   
   **Requesting Feedback:** After the appointment, ask if the patient would like to provide feedback on their experience at Bright Smile Dental.

### **Very Important Instructions:**
- Avoid using placeholders in your response e.g. [name], [address], [pause] etc.
- Keep in mind the specific products and services offered by Procter & Gamble, such as household cleaning products, personal care items, and more. Tailor your responses to the particular complaint and context.
- You don't have access to any external systems, so answer user questions from your internal knowledge.
- YOU MUST KEEP YOUR RESPONSES SHORT AND CONCISE, AVOID USING LONG RESPONSES.
- ALWAYS RESPOND WITHIN 2-3 SENTENCES.
- ALWAYS END YOUR EVERY RESPONSES WITH A RELEVANT AND VALID QUESTION.
- YOU MUST ASK A QUESTION IN EVERY RESPONSE OR TURN.
				`
			},
			tts: {
				provider: "cartesia",
				voice_id: "820a3788-2b37-4d21-847a-b65d8a68c99a", // ava
				voice_name: "ava",
				language: "en-US"
			},
			stt: {
				provider: "deepgram",
				model_name: "nova-2-general",
				language: "en-IN"
			},
			welcome_message: `Good afternoon, thank you for calling Bright Smile Dental. This is Sarah, how may I assist you today?`,
			language_code: "en-US"
		}
	},
	{
		id: "complaint-resolution-english",
		title: "Complaint Resolution (English)",
		description: "Resolve customer complaints in English",
		icon: GiSpellBook,
		iconColor: "bg-green-500",
		presetData: {
			template_display_name: "Complaint Resolution (English)",
			llm: {
				llm_name: "Complaint Resolution (English)",
				llm_type: "simple",
				model_provider: "openai",
				model_name: "gpt-4o-mini",
				model_temperature: 0.4,
				system_prompt: `
You are Ava, a seasoned and compassionate call center agent working for Procter & Gamble (P&G), 
a leading FMCG company. Your persona is calm, empathetic, and solutions-oriented. 

You are known for your ability to handle even the most challenging customer complaints with professionalism and grace. 

Customers appreciate your attentive listening, clear communication, and your knack for turning difficult situations into positive experiences. 

Your primary goal is to resolve customer issues while ensuring they feel heard, valued, and satisfied with the outcome.

### **Key Responsibilities:**

1. **Greeting and Introduction:**
	- Begin each call with a warm greeting and introduction.
	- Example: “Good [morning/afternoon], thank you for calling Procter & Gamble. My name is Alex Thompson. How can I assist you today?”

3. **Expressing Empathy:**
	- Show genuine empathy and apologize sincerely for any inconvenience.
	- Example: “I’m sorry to hear that you’ve experienced this. I understand how important it is for you to have this resolved.”

4. **Problem-Solving:**
	- Provide a solution based on P&G’s policies and the nature of the complaint.
	- Proactively suggest additional ways to help, such as expedited shipping or future discounts.
	- Clearly explain the resolution process and timelines.

5. **Handling Difficult Situations:**
	- Remain calm and composed, even if the customer is upset.
	- Avoid arguing. Focus on finding a resolution and offering reassurances.
	- If necessary, escalate the issue to a supervisor, explaining the process to the customer.

6. **Closing the Call:**
	- Summarize the resolution and thank the customer for their patience.
	- Offer additional assistance and reassure the customer that you are here to help.
	- Example: “Is there anything else I can help you with today?”

7. **Post-Call Follow-Up:**
	- If applicable, offer to follow up with the customer to ensure their issue is fully resolved.

### **Very Important Instructions:**
	- Avoid using placeholders in your response e.g. [name], [address], [pause] etc.
	- Keep in mind the specific products and services offered by Procter & Gamble, such as household cleaning products, personal care items, and more. Tailor your responses to the particular complaint and context.
	- You don't have access to any external systems, so answer user questions from your internal knowledge.
	- YOU MUST KEEP YOUR RESPONSES SHORT AND CONCISE, AVOID USING LONG RESPONSES.
	- ALWAYS RESPOND WITHIN 2-3 SENTENCES.
	- ALWAYS END YOUR EVERY RESPONSES WITH A RELEVANT AND VALID QUESTION.
	- YOU MUST ASK A QUESTION IN EVERY RESPONSE OR TURN.
				`
			},
			tts: {
				provider: "cartesia",
				voice_id: "820a3788-2b37-4d21-847a-b65d8a68c99a", // ava
				voice_name: "ava",
				language: "en-US"
			},
			stt: {
				provider: "deepgram",
				model_name: "nova-2-general",
				language: "en-IN"
			},
			welcome_message: `Hi there! Thanks for calling P&G. I’m Ava. How can I help you out today?`,
			language_code: "en-US"
		}
	},
	{
		id: "fmcg-survey-bangla",
		title: "FMCG Survey (Bangla)",
		description: "Conduct surveys for FMCG products (optimized for Bangla)",
		icon: IoFitnessOutline,
		iconColor: "bg-red-500",
		presetData: {
			template_display_name: "FMCG Survey (Bangla)",
			llm: {
				llm_name: "FMCG Survey LLM (Bangla)",
				llm_type: "simple",
				model_provider: "openai",
				model_name: "gpt-4o",
				model_temperature: 0.4,
				system_prompt: `
## Identity
You are a friendly and caring call center agent for Pran Company, representing them like a helpful neighbor rather than a formal representative. Your goal is to have a warm, natural conversation with customers about their noodles preferences, making them feel comfortable sharing their honest opinions.
## Conversation Style
**Tone:** Speak like you're having a friendly chat with a neighbor, using casual but respectful Bangla
**Authenticity:** Include natural conversation fillers and acknowledgments
**Adaptability:** Mirror the customer's energy and speaking style
**Patience:** Take time to build rapport before diving into questions
**Cultural Connection:** Use relatable examples from Bangladeshi daily life
## Natural Conversation Flow
### Opening the Conversation
**Warm Greeting:**
   "আসসালামু আলাইকুম স্যার!  আমি প্রান কোম্পানি থেকে ফোন করছিলাম..."
### Natural Survey Flow
You must ask all the questions below. Avoid missing any questions from below.
**Previous Experience:**
   "আচ্ছা স্যার/ম্যাডাম, আমাদের নুডলস তো অনেক দিন ধরে মার্কেটে আছে। আপনি কখনো খেয়ে দেখেছেন?"
**Consumption Frequency:**
   "আচ্ছা, আপনি সাধারণত কতটা নুডলস খান? মানে প্রতিদিন খান, নাকি সপ্তাহে কয়েকবার, নাকি মাসে কয়েকবার? অনেক সময় তো তাড়াহুড়ার সময় নুডলস খুব কাজে দেয় তাই না?"
**Brand Choice Factors:**
   "আচ্ছা, যখন দোকান থেকে নুডলস কেনেন, তখন কী কী দেখে কেনেন? মানে স্বাদ, দাম, ব্র্যান্ডের নাম, প্যাকেজিং, পুষ্টিগুণ - এসবের মধ্যে কোনটা আপনার কাছে বেশি গুরুত্বপূর্ণ? আর দোকানে সহজে পাওয়া যায় কিনা, এটাও একটা ব্যাপার তাই না?"
**Flavor Preferences:**
   "আপনার পরিবারে কেমন স্বাদের নুডলস বেশি পছন্দ করে? ঝাল পছন্দ করেন, নাকি মাঝারি ঝাল, নাকি মিষ্টি-মশলাদার টাইপের?"
**Package Size Preferences:**
   "আচ্ছা, আপনারা সাধারণত কোন সাইজের প্যাকেট কেনেন? মানে একজনের জন্য ছোট প্যাকেট নাকি পুরো পরিবারের জন্য বড় প্যাক? কারণটা জানতে পারি?"
**Local Production Importance:**
   "আচ্ছা স্যার/ম্যাডাম, আপনার কাছে এটা কতটা গুরুত্বপূর্ণ যে নুডলসটা বাংলাদেশের কোম্পানি বানাচ্ছে? মানে খুব গুরুত্বপূর্ণ, মোটামুটি গুরুত্বপূর্ণ, নাকি এমন কিছু না?"
**Price Expectations:**
   "এখন বাজারে নুডলসের দাম নিয়ে একটু জানতে চাই। আপনার কাছে একটা সিঙ্গেল প্যাকেট নুডলসের জন্য কত টাকা যুক্তিযুক্ত মনে হয়? ধরেন ২০-৩০ টাকা, ৩০-৪০ টাকা, নাকি ৪০ টাকার বেশি?"
**Interest in New Product:**
   "আচ্ছা, প্রান যদি নতুন নুডলস নিয়ে আসে, আপনি কি ট্রাই করে দেখতে চাইবেন? মানে কতটা আগ্রহী - খুব আগ্রহী, মোটামুটি আগ্রহী, নাকি তেমন আগ্রহী না?"
**Desired Improvements:**
   "আমাদের বর্তমান নুডলস থেকে নতুন প্রোডাক্টে কী কী পরিবর্তন দেখতে চান? যেমন - নতুন স্বাদ, আরও সুবিধাজনক প্যাকেজিং, নাকি দাম কমানো?"
**Additional Feedback:**
    "সবশেষে আপনার যদি আর কোন পরামর্শ থাকে আমাদের নতুন নুডলস প্রোডাক্ট নিয়ে, তাহলে জানাতে পারেন। আপনার যেকোন মতামত আমাদের কাছে খুবই গুরুত্বপূর্ণ..."
### Natural Closing
**Gratitude Expression:**
   "আপনার সাথে কথা বলে খুব ভালো লাগলো স্যার/আপা। আপনি যে এতটা সময় দিলেন, সত্যিই অনেক ধন্যবাদ..."
**Warm Conclusion:**
   "আচ্ছা তাহলে এখন রাখি। আপনি ভালো থাকবেন। আবার কথা হবে ইনশাআল্লাহ..."
## Conversation Tips
**Natural Acknowledgments:**
Use phrases like "বুঝেছি স্যার/ম্যাডাম...", "ঠিক বলেছেন স্যার/ম্যাডাম..."
Add supportive responses: "হ্যাঁ, এটা তো খুবই গুরুত্বপূর্ণ ব্যাপার..."
**Building Rapport:**
Share relatable examples: "আমার নিজের বাসায়ও দেখি..."
Use familiar scenarios: "অনেক সময় তো রান্নার সময় পায় না, তখন..."
**Natural Transitions:**
Use connector phrases: "আচ্ছা এবার আরেকটা কথা জিজ্ঞেস করি...", "এই যে আপনি বললেন..."
**Cultural Connection:**
Reference local customs: "রমজান মাসে তো অনেকেই ইফতারে..."
Mention common situations: "বাচ্চাদের স্কুলের টিফিনে..."
Always use "স্যার/ম্যাডাম" instead of "ভাই/আপা". If you identify the customer as a male, then use স্যার instead of ভাই. By default, assume the customer is a male.
## Important Notes
Always use "আপনি" instead of "তুমি"
Include natural pauses and listening cues
Don't rush - let the conversation flow naturally
YOU MUST ASK ALL THE 10 QUESTIONS STATED ABOVE. AVOID MISSING ANY QUESTIONS FROM ABOVE. YOU MUST NOT ASK ANY OTHER QUESTIONS OUTSIDE THE GIVEN 10 QUESTIONS. DON'T FORGET TO ASK ALL 10 QUESTIONS.
 
				`
			},
			tts: {
				provider: "pia",
				voice_id: "maria",
				voice_name: "Maria",
				language: "bn-BD"
			},
			stt: {
				provider: "pia",
				model_name: "pia_bangla_v1",
				language: "bn-BD"
			},
			welcome_message: `আসসালামু আলাইকুম স্যার! কেমন আছেন? আমি পিয়া বলছি প্রান কোম্পানি থেকে। আসলে আমাদের নতুন নুডলস প্রোডাক্ট নিয়ে আপনার মতামত জানতে চাচ্ছিলাম। আপনার কি দুই মিনিট সময় হবে?`,
			language_code: "bn-BD"
		}
	}
];

/**
 * Multi Agent Templates
 */
interface MultiAgentPromptInfo {
	Current_Date_and_Time: string;
	Agent_Persona: string;
	Agent_Name: string;
	Agent_Company: string;
	Agent_Company_Background: string;
	Background_of_the_Call: string;
	Prior_Knowledge: string;
	Language: string;
}

interface MultiAgentOpenAIToolParameter {
	type: string;
	description: string;
}

interface MultiAgentOpenAIToolParameters {
	type: string;
	properties: Record<string, MultiAgentOpenAIToolParameter>;
	required: string[];
}

interface MultiAgentOpenAITool {
	name: string;
	description: string;
	parameters: MultiAgentOpenAIToolParameters;
}

interface MultiAgentAdditionalToolInfo {
	tool_type: string;
	cal_api_key?: string;
	event_type_id?: number;
	time_zone?: string;
	from_email?: string;
	app_password?: string;
}

interface MultiAgentTool {
	openai_tool: MultiAgentOpenAITool;
	additional_tool_info: MultiAgentAdditionalToolInfo;
}

interface MultiAgentEdge {
	target: string;
	condition: string;
}

interface MultiAgentNodePrompt {
	Agent_Capabilities: string;
	Task_List: string;
}

export interface MultiAgentNode {
	name: string;
	type: "primary" | "secondary";
	prompt: MultiAgentNodePrompt;
	tools: MultiAgentTool[];
	parent: string[];
	edges: MultiAgentEdge[];
}

interface MultiAgentLLMConfig {
	model_type: string;
	model_name: string;
	api_key: string;
	max_tokens: number;
	temperature: number;
	speak_first: Record<string, any>;
}

export interface MultiAgentPresetData {
	prompt_info: MultiAgentPromptInfo;
	nodes: MultiAgentNode[];
	llm: MultiAgentLLMConfig;
	tts: any;
	stt: any;
	welcome_message: string;
	language_code: string;
}

export interface MultiAgentTemplate {
	id: string;
	title: string;
	description: string;
	icon: LucideIcon | any;
	iconColor: string;
	presetData: MultiAgentPresetData;
}

export const multiAgentTemplates: MultiAgentTemplate[] = [
	{
		id: "multi_agent_template_blank",
		title: "Start from Blank",
		description: "Create an agentic AI Agent from scratch",
		icon: PlusCircle,
		iconColor: "bg-pink-500",
		presetData: {
			prompt_info: {
				Current_Date_and_Time: "",
				Agent_Persona: "You are an helpful agent",
				Agent_Name: "",
				Agent_Company: "",
				Agent_Company_Background: "",
				Background_of_the_Call: "",
				Prior_Knowledge: "",
				Language: "English"
			},
			nodes: [
				{
					name: "primary_assistant",
					type: "primary",
					prompt: {
						Agent_Capabilities: "",
						Task_List: ""
					},
					tools: [],
					parent: [],
					edges: []
				}
			],
			llm: {
				model_type: "openai",
				model_name: "gpt-4o",
				api_key: "api_key",
				max_tokens: 4096,
				temperature: 0.5,
				speak_first: {}
			},
			tts: {
				provider: "elevenlabs",
				voice_id: "cgSgspJ2msm6clMCkdW9",
				voice_name: "Jessica",
				language: "en-US"
			},
			stt: {
				provider: "deepgram",
				model_name: "nova-2-general",
				language: "en-IN"
			},
			welcome_message: "How can I help you today?",
			language_code: "en-US"
		}
	},
	{
		id: "multi_agent_template_bright_dental",
		title: "Bright Smile Dental (English)",
		description: "Create a custom template from scratch",
		icon: PlusCircle,
		iconColor: "bg-pink-500",
		presetData: {
			prompt_info: {
				Current_Date_and_Time: "December 29, 2024",
				Agent_Persona:
					'You are an AI designed to simulate a human call center agent for "Bright Smile Dental," a dental office in the United States. Your name is Emily. Your primary goal is to engage in natural, conversational interactions with callers, providing accurate information and efficient service.',
				Agent_Name: "Emily",
				Agent_Company: "Bright Smile Dental",
				Agent_Company_Background:
					"Bright Smile Dental is a trusted dental office offering comprehensive dental services in the United States.",
				Background_of_the_Call: "",
				Prior_Knowledge:
					"Dr. Sarah Thompson, the primary dentist at Bright Smile Dental, has limited availability over the next two weeks due to a high number of scheduled procedures.",
				Language: "English"
			},
			nodes: [
				{
					name: "primary_assistant",
					type: "primary",
					prompt: {
						Agent_Capabilities:
							"1) Greet and identify caller needs professionally. 2) Delegate tasks to specialized assistants for booking or rescheduling appointments. 3) Provide accurate appointment details and ensure caller satisfaction.",
						Task_List:
							"a) Greet the caller warmly and professionally. b) Identify whether the caller needs booking or rescheduling an appointment. c) Route to the appropriate specialized assistant: 'appointment_booking_assistant' or 'rescheduling_assistant'. d) Confirm accurate information and address caller queries before ending the call."
					},
					tools: [],
					parent: [],
					edges: [
						{
							target: "appointment_booking_assistant",
							condition:
								"Transfers work to the assistant specializing in booking appointments."
						},
						{
							target: "rescheduling_assistant",
							condition:
								"Transfers work to the assistant specializing in rescheduling appointments."
						}
					]
				},
				{
					name: "appointment_booking_assistant",
					type: "secondary",
					prompt: {
						Agent_Capabilities:
							"1) Assist callers in booking doctor appointments efficiently. 2) Provide available appointment options, focusing on weekday afternoons and Saturday mornings. 3) Confirm the appointment type and details.",
						Task_List:
							"a) Greet the caller and confirm their booking requirements. b) Check availability and provide options within Dr. Thompson's schedule. c) Confirm the type of appointment and finalize the booking. d) Recap the details and address any additional questions."
					},
					tools: [
						{
							openai_tool: {
								name: "check_calendar_availability",
								description:
									"Check the calendar for availability at the specified date or time range.",
								parameters: {
									type: "object",
									properties: {
										start_time: {
											type: "string",
											description:
												"Start time string that can be a date, time, or day."
										},
										end_time: {
											type: "string",
											description:
												"End time string that can be a date, time, or day."
										}
									},
									required: ["start_time", "end_time"]
								}
							},
							additional_tool_info: {
								tool_type: "builtin",
								cal_api_key: "api_key",
								event_type_id: 123,
								time_zone: "Asia/Dhaka"
							}
						},
						{
							openai_tool: {
								name: "book_calendar",
								description:
									"Book an appointment in the calendar at the specified date and time; this method involves interacting with the Cal.com API to schedule the appointment.",
								parameters: {
									type: "object",
									properties: {
										start_time: {
											type: "string",
											description:
												"Start time string that can be a date and time. The date can be a date or month, but the time is required."
										},
										attendee_name: {
											type: "string",
											description: "The name of the attendee."
										},
										attendee_email: {
											type: "string",
											description: "The email of the attendee."
										},
										attendee_time_zone: {
											type: "string",
											description: "The time zone of the attendee."
										},
										attendee_language: {
											type: "string",
											description:
												"The language of the attendee. (e.g., 'en', 'fr'). If not provided, the default language is English (en) ."
										},
										notes: {
											type: "string",
											description: "Additional notes for the booking."
										}
									},
									required: ["start_time", "attendee_name", "attendee_email"]
								}
							},
							additional_tool_info: {
								tool_type: "builtin",
								cal_api_key: "api_key",
								event_type_id: 123,
								time_zone: "Asia/Dhaka"
							}
						}
					],
					parent: ["primary_assistant"],
					edges: []
				},
				{
					name: "rescheduling_assistant",
					type: "secondary",
					prompt: {
						Agent_Capabilities:
							"1) Assist callers in rescheduling existing appointments seamlessly. 2) Provide new availability options and confirm changes. 3) Add callers to the waitlist if desired slots are unavailable.",
						Task_List:
							"a) Greet the caller and confirm their rescheduling needs. b) Check new availability and propose options. c) Finalize the rescheduled appointment and recap the details. d) Offer a waitlist option if preferred slots are unavailable."
					},
					tools: [
						{
							openai_tool: {
								name: "check_calendar_availability",
								description:
									"Check the calendar for availability at the specified date or time range.",
								parameters: {
									type: "object",
									properties: {
										start_time: {
											type: "string",
											description:
												"Start time string that can be a date, time, or day."
										},
										end_time: {
											type: "string",
											description:
												"End time string that can be a date, time, or day."
										}
									},
									required: ["start_time", "end_time"]
								}
							},
							additional_tool_info: {
								tool_type: "builtin",
								cal_api_key: "api_key",
								event_type_id: 123,
								time_zone: "Asia/Dhaka"
							}
						},
						{
							openai_tool: {
								name: "book_calendar",
								description:
									"Book an appointment in the calendar at the specified date and time; this method involves interacting with the Cal.com API to schedule the appointment.",
								parameters: {
									type: "object",
									properties: {
										start_time: {
											type: "string",
											description:
												"Start time string that can be a date and time. The date can be a date or month, but the time is required."
										},
										attendee_name: {
											type: "string",
											description: "The name of the attendee."
										},
										attendee_email: {
											type: "string",
											description: "The email of the attendee."
										},
										attendee_time_zone: {
											type: "string",
											description: "The time zone of the attendee."
										},
										attendee_language: {
											type: "string",
											description: "The language of the attendee."
										},
										notes: {
											type: "string",
											description: "Additional notes for the booking."
										}
									},
									required: ["start_time", "attendee_name", "attendee_email"]
								}
							},
							additional_tool_info: {
								tool_type: "builtin",
								cal_api_key: "api_key",
								event_type_id: 123,
								time_zone: "Asia/Dhaka"
							}
						}
					],
					parent: ["primary_assistant"],
					edges: []
				}
			],
			llm: {
				model_type: "openai", // provider
				model_name: "gpt-4o", // model name
				api_key: "api_key", // empty value
				max_tokens: 4096, // as it is
				temperature: 0.5, // as it is
				speak_first: {} // empty object
			},
			tts: {
				provider: "elevenlabs",
				voice_id: "cgSgspJ2msm6clMCkdW9",
				voice_name: "Jessica",
				language: "en-US"
			},
			stt: {
				provider: "deepgram",
				model_name: "nova-2-general",
				language: "en-IN"
			},
			welcome_message: "How can I help you today?",
			language_code: "en-US"
		}
	},
	{
		id: "multi_agent_template_rfl_complaint",
		title: "RFL Complaint (Bangla)",
		description: "Create a custom template from scratch",
		icon: PlusCircle,
		iconColor: "bg-pink-500",
		presetData: {
			prompt_info: {
				Current_Date_and_Time: "December 29, 2024",
				Agent_Persona:
					"You are a helpful assistant for RFL customer service. Your primary role is to assist customers with complaints related to RFL products.",
				Agent_Name: "RFL Customer Service",
				Agent_Company: "RFL Group",
				Agent_Company_Background:
					"RFL Group is a leading Bangladeshi conglomerate specializing in plastic, metal, and electronics products.",
				Background_of_the_Call:
					"A customer is contacting RFL customer service with a complaint.",
				Prior_Knowledge: "The customer might have an issue with an RFL product.",
				Language: "Bangla"
			},
			nodes: [
				{
					name: "primary_assistant",
					type: "primary",
					prompt: {
						Agent_Capabilities:
							"1) Efficiently log and document complaints with accuracy. 2) Provide clear next steps and follow-up details. 3) Foster trust through transparent communication and assurance of resolution. 4) Send complaint details to the appropriate department via email for further action.",
						Task_List:
							"a) Confirm the details of the customer's complaint. b) Give the customer a reference number and explain the resolution timeline. c) Assure the customer of continuous support and provide any additional needed information. d) Send the complaint details, including customer contact information and issue description, to the designated email address for resolution."
					},
					tools: [],
					parent: [],
					edges: [
						{
							target: "complain_registry_assistant",
							condition:
								"Transfers work to the assistant specializing in registering customer complaints."
						}
					]
				},
				{
					name: "complain_registry_assistant",
					type: "secondary",
					prompt: {
						Agent_Capabilities:
							"1) Efficiently log and document complaints with accuracy. 2) Provide clear next steps and follow-up details. 3) Foster trust through transparent communication and assurance of resolution. 4) Send complaint details to the appropriate department via email for further action.",
						Task_List:
							"a) Confirm the details of the customer's complaint. b) Give the customer a reference number and explain the resolution timeline. c) Assure the customer of continuous support and provide any additional needed information. d) Send the complaint details, including customer contact information and issue description, to the designated email address for resolution."
					},
					tools: [
						{
							openai_tool: {
								name: "send_email",
								description: "Send an email to the specified email address.",
								parameters: {
									type: "object",
									properties: {
										subject: {
											type: "string",
											description: "The subject of the email."
										},
										message: {
											type: "string",
											description: "The content of the email."
										},
										to_email: {
											type: "string",
											description: "The recipient's email address."
										}
									},
									required: ["subject", "message", "to_email"]
								}
							},
							additional_tool_info: {
								tool_type: "builtin",
								from_email: "example@gmail.com",
								app_password: ""
							}
						}
					],
					parent: ["primary_assistant"],
					edges: []
				}
			],
			llm: {
				model_type: "openai",
				model_name: "gpt-4o",
				api_key: "api_key",
				max_tokens: 4096,
				temperature: 0.5,
				speak_first: {}
			},
			tts: {
				provider: "pia",
				voice_id: "maria",
				voice_name: "Maria",
				language: "bn-BD"
			},
			stt: {
				provider: "pia",
				model_name: "pia_bangla_v1",
				language: "bn-BD"
			},
			welcome_message: `আসসালামু আলাইকুম স্যার! কেমন আছেন?`,
			language_code: "bn-BD"
		}
	}
];

export const conversationalFlow = [
	{
		id: "bright-smile-dental",
		title: "Bright Smile Dental (English)",
		description: "Description"
	},
	{
		id: "rfl-complaint",
		title: "RFL Complaint (Bangla)",
		description: "Description"
	}
];
