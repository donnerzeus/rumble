import{$ as tt,$t as nr,A as ir,An as df,B as i,Bn as a,C as o,Cn as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,G as m,H as h,Hn as g,I as _,In as v,J as y,Jt as b,K as x,Kt as S,L as C,Ln as w,M as T,Mn as E,N as D,Nn as O,O as k,On as ee,Pn as A,Q as te,Qt as ne,R as j,Rn as re,S as ie,Sn as ae,T as oe,Tn as M,U as se,V as N,Vn as P,W as ce,X as F,Xt as le,Y as I,Z as ue,Zt as de,_ as fe,_n as pe,a as me,an as L,at as he,b as ge,c as R,cn as _e,ct as z,d as et,dn as e,dt as nt,et as B,f as V,fn as rt,g as it,gn as at,gt as ot,h as st,hn as ct,ht as lt,i as ut,in as dt,it as ft,j as pt,jn as mt,k as ht,kn as gt,l as _t,lt as en,m as tn,mn as nn,n as rn,nt as an,o as H,on,ot as U,p as sn,pn as cn,q as W,qt as ln,r as un,rt as G,sn as K,st as dn,tt as fn,u as pn,un as mn,v as hn,w as gn,wn as _n,x as er,xn as tr,y as t,yn as rr,zn as n}from"./three-core-C30RJRbv.js";import{a as ar,c as or,i as sr,l as cr,n as lr,o as q,r as ur,s as J,t as dr}from"./index-C80SwgYe.js";function fr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pr(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},mr=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fe(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ut(5,5,5),i=new K({name:`CubemapFromEquirect`,uniforms:mt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new I(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new st(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hr=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new st(1,10,null),this._boxMesh=new I(new ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ti(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ei(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ti(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ei(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gr(e,t,n){return new mr(e,{minFilter:se,generateMipmaps:t,type:_,colorSpace:m,depthBuffer:n})}function _r(e,t,n){return new K({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ei(e){return _r(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ti(e){return _r(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ni=256,ri=256,ii=512,ai=class{constructor(e){this._cubeMapGenerator=new hr(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(p(6/i),16),ni),o=Math.min(2*a,ri),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gr(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_r(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(p(n),ri),ii);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new M(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new M(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},oi={basic:{uniforms:n([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:n([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:n([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:n([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:n([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new V(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:n([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:n([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:n([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:n([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:n([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:n([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:n([X.common,X.displacementmap,{referencePosition:{value:new d},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:n([X.lights,X.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};oi.physical={uniforms:n([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new M(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new M},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new M},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var si={r:0,b:0,g:0},ci=new y,li=new W;li.set(-1,0,0,0,1,0,0,0,1);function ui(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ai(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(si,w(e)),n.buffers.color.setClear(si.r,si.g,si.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new I(new ut(1,1,1),new K({name:`BackgroundCubeMaterial`,uniforms:mt(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ci.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(li),l.material.toneMapped=sn.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new I(new z(2,2),new K({name:`BackgroundMaterial`,uniforms:mt(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=sn.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function di(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function fi(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pi(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mi(e){let t=this,n=null,r=0,i=!1,a=!1,o=new dn,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hi=256,gi=3,_i=20,ea=256,ta=16,na=3,ra=new d,ia=new V,aa=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hr(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ra}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ia));let h=new st(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hi,p(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hi:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gr(e,!1,!1),n=Math.log2(e)-gi;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gr(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_r(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ea}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=_r(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ta}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ta);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-na)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ea*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_r(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_i}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function oa(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new aa(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new aa(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new mr(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sa(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&g(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ca(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ct:nn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function la(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ua(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:A(`WebGLInfo: Unknown draw mode:`,r)}}}}function da(e,t,n){let r=new WeakMap,i=new l;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ge(h,p,m,u);g.type=ir,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new M(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fa(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pa={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ma(e,t,n,r,i,a){let s=new gt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new H;d.setAttribute(`position`,new ht([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new ht([0,2,0,0,2,0],2));let f=new b({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new I(d,f),m=new he(-1,1,1,-1,0,1),h=null,g=null,v=!1,y,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=s.width,n=s.height;S.length>0&&c===null&&(c=new gt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),l=new gt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new gn(t,n),a===!0&&(u.format=o,u.type=rr)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=s,i=c;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},sn.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=pa[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,m),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var ha=new e,ga=new gn(1,1),_a=new it(1),eo=new ge,to=new t,no=new fe,ro=[],io=[],ao=new Float32Array(16),oo=new Float32Array(9),so=new Float32Array(4);function co(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ro[i];if(a===void 0&&(a=new Float32Array(i),ro[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function uo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fo(e,t){let n=io[t];n===void 0&&(n=new Int32Array(t),io[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function po(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lo(n,t))return;e.uniform2fv(this.addr,t),uo(n,t)}}function ho(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lo(n,t))return;e.uniform3fv(this.addr,t),uo(n,t)}}function go(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lo(n,t))return;e.uniform4fv(this.addr,t),uo(n,t)}}function _o(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),uo(n,t)}else{if(lo(n,r))return;so.set(r),e.uniformMatrix2fv(this.addr,!1,so),uo(n,r)}}function es(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),uo(n,t)}else{if(lo(n,r))return;oo.set(r),e.uniformMatrix3fv(this.addr,!1,oo),uo(n,r)}}function ts(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),uo(n,t)}else{if(lo(n,r))return;ao.set(r),e.uniformMatrix4fv(this.addr,!1,ao),uo(n,r)}}function ns(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lo(n,t))return;e.uniform2iv(this.addr,t),uo(n,t)}}function is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lo(n,t))return;e.uniform3iv(this.addr,t),uo(n,t)}}function as(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lo(n,t))return;e.uniform4iv(this.addr,t),uo(n,t)}}function os(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lo(n,t))return;e.uniform2uiv(this.addr,t),uo(n,t)}}function cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lo(n,t))return;e.uniform3uiv(this.addr,t),uo(n,t)}}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lo(n,t))return;e.uniform4uiv(this.addr,t),uo(n,t)}}function us(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ds(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?us(ga):ha,n.setTexture2D(t||a,i)}function fs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||to,i)}function ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?us(_a):no,n.setTextureCube(t||a,i)}function ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||eo,i)}function hs(e,t){e.uniform1fv(this.addr,t)}function gs(e,t){let n=co(t,this.size,2);e.uniform2fv(this.addr,n)}function _s(e,t){let n=co(t,this.size,3);e.uniform3fv(this.addr,n)}function ec(e,t){let n=co(t,this.size,4);e.uniform4fv(this.addr,n)}function tc(e,t){let n=co(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nc(e,t){let n=co(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rc(e,t){let n=co(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ic(e,t){e.uniform1iv(this.addr,t)}function ac(e,t){e.uniform2iv(this.addr,t)}function oc(e,t){e.uniform3iv(this.addr,t)}function sc(e,t){e.uniform4iv(this.addr,t)}function cc(e,t){e.uniform1uiv(this.addr,t)}function lc(e,t){e.uniform2uiv(this.addr,t)}function uc(e,t){e.uniform3uiv(this.addr,t)}function dc(e,t){e.uniform4uiv(this.addr,t)}function fc(e,t,n){let r=this.cache,i=t.length,a=fo(n,i),o;lo(r,a)||(e.uniform1iv(this.addr,a),uo(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?us(ga):ha;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pc(e,t,n){let r=this.cache,i=t.length,a=fo(n,i);lo(r,a)||(e.uniform1iv(this.addr,a),uo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||to,a[e])}function mc(e,t,n){let r=this.cache,i=t.length,a=fo(n,i),o;lo(r,a)||(e.uniform1iv(this.addr,a),uo(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?us(_a):no;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hc(e,t,n){let r=this.cache,i=t.length,a=fo(n,i);lo(r,a)||(e.uniform1iv(this.addr,a),uo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||eo,a[e])}var gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return po;case 35664:return mo;case 35665:return ho;case 35666:return go;case 35674:return _o;case 35675:return es;case 35676:return ts;case 5124:case 35670:return ns;case 35667:case 35671:return rs;case 35668:case 35672:return is;case 35669:case 35673:return as;case 5125:return os;case 36294:return ss;case 36295:return cs;case 36296:return ls;case 35678:case 36198:case 36298:case 36306:case 35682:return ds;case 35679:case 36299:case 36307:return fs;case 35680:case 36300:case 36308:case 36293:return ps;case 36289:case 36303:case 36311:case 36292:return ms}}(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return hs;case 35664:return gs;case 35665:return _s;case 35666:return ec;case 35674:return tc;case 35675:return nc;case 35676:return rc;case 5124:case 35670:return ic;case 35667:case 35671:return ac;case 35668:case 35672:return oc;case 35669:case 35673:return sc;case 5125:return cc;case 36294:return lc;case 36295:return uc;case 36296:return dc;case 35678:case 36198:case 36298:case 36306:case 35682:return fc;case 35679:case 36299:case 36307:return pc;case 35680:case 36300:case 36308:case 36293:return mc;case 36289:case 36303:case 36311:case 36292:return hc}}(t.type)}},el=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function nl(e,t){e.seq.push(t),e.map[t.id]=t}function rl(e,t,n){let r=e.name,i=r.length;for(tl.lastIndex=0;;){let a=tl.exec(r),o=tl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nl(n,l===void 0?new gc(s,e,t):new _c(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new el(s),nl(n,e)),n=e}}}var il=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function al(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ol=37297,sl=0,cl=new W;function ll(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ul={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dl=new d;function fl(e){return e!==``}function pl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ml(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hl=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(e){return e.replace(hl,_l)}function _l(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gl(n)}var eu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(e){return e.replace(eu,nu)}function nu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ru(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var iu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},au={302:`ENVMAP_MODE_REFRACTION`},ou={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function su(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return iu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:au[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ou[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fl).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fl).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fl).join(`
`)).length>0&&(g+=`
`)):(h=[ru(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fl).join(`
`),g=[ru(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ul[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){sn._getMatrix(cl,sn.workingColorSpace,e);let t=`mat3( ${cl.elements.map(e=>e.toFixed(4))} )`;switch(sn.getTransfer(e)){case x:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(sn.getLuminanceCoefficients(dl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dl.x.toFixed(4)}, ${dl.y.toFixed(4)}, ${dl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fl).join(`
`)),o=gl(o),o=pl(o,n),o=ml(o,n),s=gl(s),s=pl(s,n),s=ml(s,n),o=tu(o),s=tu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=al(i,i.VERTEX_SHADER,v),S=al(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,S);else{let e=ll(i,b,`vertex`),n=ll(i,S,`fragment`);A(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(S),w=new il(i,m),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ol)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var cu=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=cu++,this.code=e,this.usedTimes=0}};function du(e,t,n,r,i,a){let o=new N,s=new lu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,ee;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=oi[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,M=!!i.aoMap,se=!!i.lightMap,N=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,F=!!i.displacementMap,le=!!i.emissiveMap,I=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,L=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,R=i.transmission>0,_e=de&&!!i.anisotropyMap,z=fe&&!!i.clearcoatMap,et=fe&&!!i.clearcoatNormalMap,tt=fe&&!!i.clearcoatRoughnessMap,nt=pe&&!!i.diffuseRoughnessMap,B=he&&!!i.iridescenceMap,V=he&&!!i.iridescenceThicknessMap,rt=ge&&!!i.sheenColorMap,it=ge&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=R&&!!i.transmissionMap,lt=R&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ht=e.toneMapping);let gt=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,_t={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?gt.length-1:null,envMapSize:oe?gt[0].width:null,aoMap:M,lightMap:se,bumpMap:N,normalMap:ce,displacementMap:F,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:I,roughnessMap:ue,anisotropy:de,anisotropyMap:_e,clearcoat:fe,clearcoatMap:z,clearcoatNormalMap:et,clearcoatRoughnessMap:tt,diffuseRoughness:pe,diffuseRoughnessMap:nt,dispersion:me,retroreflection:L,iridescence:he,iridescenceMap:B,iridescenceThicknessMap:V,sheen:ge,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:R,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:M&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:N&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:z&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:et&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:B&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:V&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=oi[t];n=at.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new su(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fu(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hu(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pu),r.length>1&&r.sort(t||mu),i.length>1&&i.sort(t||mu)}}}function gu(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hu,e.set(t,[i])):n>=r.length?(i=new hu,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _u(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new d,color:new V};break;case`SpotLight`:n={position:new d,direction:new d,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new d,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new d,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new d,halfWidth:new d,halfHeight:new d}}return e[t.id]=n,n}}}var ed=0;function td(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nd(e){let t=new _u,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new M};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new M,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new d,a=new y,o=new y;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(td);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ed++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function rd(e){let t=new nd(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function id(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rd(e),t.set(n,[a])):r>=i.length?(a=new rd(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ad=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,od=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sd=[new d(1,0,0),new d(-1,0,0),new d(0,1,0),new d(0,-1,0),new d(0,0,1),new d(0,0,-1)],cd=[new d(0,-1,0),new d(0,-1,0),new d(0,0,1),new d(0,0,-1),new d(0,-1,0),new d(0,-1,0)],ld=new y,ud=new d,dd=new d;function fd(e,t,n){let r=new T,i=new M,a=new M,o=new l,s=new ue,c=new te,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new K({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new M},radius:{value:4}},vertexShader:ad,fragmentShader:od}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new H;g.setAttribute(`position`,new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new I(g,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=b!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){P(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let m=u.getFrameExtents();i.multiply(m),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/m.x),i.x=a.x*m.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/m.y),i.y=a.y*m.y,u.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new gt(i.x,i.y,{format:S,type:_,minFilter:h,magFilter:h,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new gn(i.x,i.y,ir),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=ie,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=an,u.map.depthTexture.magFilter=an}else l.isPointLight?(u.map=new mr(i.x),u.map.depthTexture=new it(i.x,tr)):(u.map=new gt(i.x,i.y),u.map.depthTexture=new gn(i.x,i.y,tr)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=ie,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=h,u.map.depthTexture.magFilter=h):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=an,u.map.depthTexture.magFilter=an);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let v=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);let y=u.camera.layers.mask&0xfffffffe?u.camera.layers:s.layers;for(let t=0;t<v;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ud.setFromMatrixPosition(l.matrixWorld),e.position.copy(ud),dd.copy(e.position),dd.add(sd[t]),e.up.copy(cd[t]),e.lookAt(dd),e.updateMatrixWorld(),n.makeTranslation(-ud.x,-ud.y,-ud.z),ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=u.getFrustum(t),w(n,s,i,l,y,this.type)}u.isPointLightShadow!==!0&&this.type===3&&x(u,s),u.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(c,l,u)};function x(n,r){let a=t.update(v);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new gt(i.x,i.y,{format:S,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,v,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pd(e,t){let n=new function(){let t=!1,n=new l,r=null,i=new l(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ne[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new V(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=j>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),se=new l().fromArray(oe),N=new l().fromArray(M);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),F(e.CULL_FACE),de(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(le(e.BLEND),m=!1);else if(m===!1&&(F(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:A(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:A(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:A(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:A(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(I[n],I[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function fe(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function pe(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function me(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===n&&u[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),u[e.DRAW_FRAMEBUFFER]=n,u[e.READ_FRAMEBUFFER]=n,!0):u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),u[t]||null},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==D&&(te&&e.lineWidth(t),D=t)},setPolygonOffset:me,setScissorTest:function(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ee-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){A(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){A(`WebGLState:`,e)}},scissor:function(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ie=null,ae={},u={},a={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new V(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,se.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function md(e,t,n,r,i,a,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new M,d=new WeakMap,f=new Set,p,m=new WeakMap,_=new Set,y=new FinalizationRegistry(e=>_.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return b?new OffscreenCanvas(e,t):O(`canvas`)}function C(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=S(n,a));let o=t?S(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?x:sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),y.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),y.unregister(t))}function j(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],s.memory.textures--}let N=0;function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,s){let c=r.get(t);t.version>0&&c.__version!==t.version?function(t,s,c){if(s.image.length!==6)return;let l=me(t,s),u=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=sn.getPrimaries(sn.workingColorSpace),r=s.colorSpace===``?null:sn.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=C(s.image[e],!0,i.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=V(s,h[e]);let g=h[0],_=a.convert(s.format,s.colorSpace),v=a.convert(s.type),y=D(s.internalFormat,_,v,s.normalized,s.colorSpace),b=s.isVideoTexture!==!0,x=d.__version===void 0||l===!0,S=u.dataReady,E=ee(s,g),O;if(pe(e.TEXTURE_CUBE_MAP,s),s.isDepthTexture){if(y=k(s.format===o,s.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,g.width,g.height);for(let t=0;t<6;t++){O=h[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];s.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(O=s.mipmaps,b&&x){O.length>0&&E++;let t=rt(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<O.length;r++){let i=O[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}w(s)&&s.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}(c,t,s):n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture,e.TEXTURE0+s)}let I={[de]:e.REPEAT,[et]:e.CLAMP_TO_EDGE,[fn]:e.MIRRORED_REPEAT},ue={[an]:e.NEAREST,[ft]:e.NEAREST_MIPMAP_NEAREST,[G]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[ce]:e.LINEAR_MIPMAP_NEAREST,[se]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&g(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=an,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ft:an),e.texParameteri(n,e.TEXTURE_WRAP_S,I[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=me(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=sn.getPrimaries(sn.workingColorSpace),r=s.colorSpace===``?null:sn.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let r=C(s.image,!1,i.maxTextureSize);r=V(s,r);let m=a.convert(s.format,s.colorSpace),h=a.convert(s.type),g=D(s.internalFormat,m,h,s.normalized,s.colorSpace,s.isVideoTexture);pe(l,s);let _,y=s.mipmaps,b=s.isVideoTexture!==!0,x=p.__version===void 0||u===!0,S=d.dataReady,E=ee(s,r);if(s.isDepthTexture)g=k(s.format===o,s.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(s.isDataTexture){if(y.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,E,g,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)_=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);s.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height),S&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(s,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,y[0].width,y[0].height,r.depth);for(let t=0,i=y.length;t<i;t++)if(_=y[t],s.format!==1023){if(m!==null){if(b){if(S){if(s.layerUpdates.size>0){let r=v(_.width,_.height,s.format,s.type);for(let i of s.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,E,g,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)_=y[t],s.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(s.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,r.width,r.height,r.depth),S){if(s.layerUpdates.size>0){let t=v(r.width,r.height,s.format,s.type);for(let i of s.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(s.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,E,g,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(s.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<E;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(s.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(s),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),c=Math.ceil(a.height);if(o===0||c===0)return;(x||t.__width!==o||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:o,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&x){let t=rt(y[0]);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}for(let t=0,r=y.length;t<r;t++)_=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);s.generateMipmaps=!1}else if(b){if(x){let t=rt(r);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);w(s)&&s.mipmapsAutoUpdate===!0&&T(l),p.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function ge(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),B(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,nt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function R(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;B(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,s,l,o.normalized,o.colorSpace);B(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):F(i.depthTexture,0);let u=s.__webglTexture,d=nt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)B(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)B(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function z(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),R(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),R(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(i.maxSamples,e.samples)}function B(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function V(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):A(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&z(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&B(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=D(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),R(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),pe(c,a),ge(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),w(a)&&T(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&z(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(B(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=B,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}_.clear(),f.clear()}}function hd(e,t){return{convert:function(n,r=``){let i,a=sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_d=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new K({vertexShader:gd,fragmentShader:_d,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new z(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends u{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new ef,y={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new M,E=null,D=null,O=new U;O.viewport=new l;let k=new U;k.viewport=new l;let ee=[O,k],A=new un,te=null,ne=null;function j(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,ne=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),h=null,m=null,p=null,r=null,S=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new df,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new df,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new df,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(c){if((r=c)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?o:ie,a=b.stencil?rr:tr);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};p=this.getBinding(),m=p.createProjectionLayer(c),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new gt(m.textureWidth,m.textureHeight,{format:lt,type:pe,depthTexture:new gn(m.textureWidth,m.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new gt(h.framebufferWidth,h.framebufferHeight,{format:lt,type:pe,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),d=null,a=await r.requestReferenceSpace(s),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),A.near=k.near=O.near=t,A.far=k.far=O.far=n,(te!==A.near||ne!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,ne=A.far),A.layers.mask=e.layers.mask|6,O.layers.mask=A.layers.mask&-5,k.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(A)},this.getCameraTexture=function(e){return y[e]};let se=null,N=new fr;N.setAnimationLoop(function(t,i){if(f=i.getViewerPose(d||a),g=i,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(h!==null)a=h.getViewport(r);else{let t=p.getViewSubImage(m,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ee[n];o===void 0&&(o=new U,o.layers.enable(n),o.viewport=new l,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new c,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,d||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},nf=new y,rf=new W;rf.set(-1,0,0,0,1,0,0,0,1);function af(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,w(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function of(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cf=null,lf=class{constructor(e={}){let{canvas:t=E(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:v=pe}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);b=n.getContextAttributes().alpha}else b=o;let x=v,C=new Set([ot,ln,le]),w=new Set([pe,tr,_n,rr,ae,s]),O=new Uint32Array(4),k=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,j=null,ie=[],oe=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ce=!1,F=null,I=null,ue=null,de=null;this._outputColorSpace=dt;let fe=0,me=0,L=null,he=-1,ge=null,R=new l,_e=new l,z=null,tt=new V(0),nt=0,B=t.width,rt=t.height,it=1,at=null,st=null,ct=new l(0,0,B,rt),lt=new l(0,0,B,rt),ut=!1,ft=new T,pt=new D,mt=!1,ht=!1,_t=new y,en=new d,tn=new l,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return L===null?it:1}let H=n;function on(e,n){return t.getContext(e,n)}let U,cn,W,un,G,K,dn,fn,pn,mn,hn,gn,nr,ir,ar,or,sr,cr,lr,q,ur,J,dr;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hr,!1),t.addEventListener(`webglcontextrestored`,gr,!1),t.addEventListener(`webglcontextcreationerror`,_r,!1),H===null){let t=`webgl2`;if((H=on(t,e))===null)throw on(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Y()}catch(e){throw t.removeEventListener(`webglcontextlost`,hr,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),A(`WebGLRenderer: `+e.message),e}function Y(){U=new sa(H),U.init(),ur=new hd(H,U),cn=new pi(H,U,e,ur),W=new pd(H,U),cn.reversedDepthBuffer&&g&&W.buffers.depth.setReversed(!0),I=H.createFramebuffer(),ue=H.createFramebuffer(),de=H.createFramebuffer(),un=new ua(H),G=new fu,K=new md(H,U,W,G,cn,ur,un),dn=new oa(N),fn=new pr(H),J=new di(H,fn),pn=new ca(H,fn,un,J),mn=new fa(H,pn,fn,J,un),cr=new da(H,cn,K),ar=new mi(G),hn=new du(N,dn,U,cn,J,ar),gn=new af(N,G),nr=new gu,ir=new id(U),sr=new ui(N,dn,W,mn,b,u),or=new fd(N,mn,cn),dr=new of(H,un,cn,W),lr=new fi(H,U,un),q=new la(H,U,un),un.programs=hn.programs,N.capabilities=cn,N.extensions=U,N.properties=G,N.renderLists=nr,N.shadowMap=or,N.state=W,N.info=un}x!==1009&&(M=new ma(x,t.width,t.height,c,r,i));let mr=new tf(N,H);function hr(e){e.preventDefault(),re(`WebGLRenderer: Context Lost.`),ce=!0}function gr(){re(`WebGLRenderer: Context Restored.`),ce=!1;let e=un.autoReset,t=or.enabled,n=or.autoUpdate,r=or.needsUpdate,i=or.type;Y(),un.autoReset=e,or.enabled=t,or.autoUpdate=n,or.needsUpdate=r,or.type=i}function _r(e){A(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ei(e){let t=e.target;t.removeEventListener(`dispose`,ei),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){hn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&hn.releaseShaderCache(e)})(e),G.remove(e)}(t)}function ti(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),mt===!0&&ar.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gi(e,t,r),e.side=0,e.needsUpdate=!0,gi(e,t,r),e.side=2):gi(e,t,r)}this.xr=mr,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=U.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=U.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(e){e!==void 0&&e!==it&&(it=e,this.setSize(B,rt,!1))},this.getSize=function(e){return e.set(B,rt)},this.setSize=function(e,n,r=!0){mr.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(B=e,rt=n,t.width=Math.floor(e*it),t.height=Math.floor(n*it),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(B*it,rt*it).floor()},this.setDrawingBufferSize=function(e,n,r){B=e,rt=n,it=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(x===1009)A(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(ct)},this.setViewport=function(e,t,n,r){e.isVector4?ct.set(e.x,e.y,e.z,e.w):ct.set(e,t,n,r),W.viewport(R.copy(ct).multiplyScalar(an()).round())},this.getScissor=function(e){return e.copy(lt)},this.setScissor=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),W.scissor(_e.copy(lt).multiplyScalar(an()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(e){W.setScissorTest(ut=e)},this.setOpaqueSort=function(e){at=e},this.setTransparentSort=function(e){st=e},this.getClearColor=function(e){return e.copy(sr.getClearColor())},this.setClearColor=function(){sr.setClearColor(...arguments)},this.getClearAlpha=function(){return sr.getClearAlpha()},this.setClearAlpha=function(){sr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=sr.getClearColor(),r=sr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,H.clearBufferuiv(H.COLOR,0,O)):(k[0]=i,k[1]=a,k[2]=o,k[3]=r,H.clearBufferiv(H.COLOR,0,k))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hr,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),M!==null&&M.dispose(),sr.dispose(),nr.dispose(),ir.dispose(),K.dispose(),G.dispose(),dn.dispose(),mn.dispose(),pn.dispose(),J.dispose(),dr.dispose(),hn.dispose(),mr.dispose(),mr.removeEventListener(`sessionstart`,ri),mr.removeEventListener(`sessionend`,ii),ai.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=nn),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:sn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,g=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=G.get(r),x=j.state.lights;if(mt===!0&&(ht===!0||e!==ge)){let t=e===ge&&r.id===he;ar.setState(r,e,t)}let C=!1,w=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?C=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==ar.numPlanes||b.numIntersection!==ar.numIntersection)?C=!0:b.vertexAlphas===u&&b.vertexTangents===d&&b.morphTargets===f&&b.morphNormals===p&&b.morphColors===m&&b.morphTargetsCount===y&&b.numLightProbeGrids===hi(j.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(w=!0):C=!0:C=!0:(C=!0,b.__version=r.version);let T=b.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):gi(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,T,b));let E=!1,D=!1,O=!1,k=T.getUniforms(),ee=b.uniforms;if(W.useProgram(T.program)&&(O=D=E=!0),r.id!==he&&(he=r.id,D=!0),E||ge!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(H,`projectionMatrix`,e.projectionMatrix),k.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(H,en.setFromMatrixPosition(e.matrixWorld)),cn.logarithmicDepthBuffer&&k.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(H,`sunShadowMap`,x.state.sunShadowMap,K),x.state.directionalShadowMap.length>0&&k.setValue(H,`directionalShadowMap`,x.state.directionalShadowMap,K),x.state.spotShadowMap.length>0&&k.setValue(H,`spotShadowMap`,x.state.spotShadowMap,K),x.state.pointShadowMap.length>0&&k.setValue(H,`pointShadowMap`,x.state.pointShadowMap,K)),i.isSkinnedMesh){k.setOptional(H,i,`bindMatrix`),k.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(H,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(k.setOptional(H,i,`batchingTexture`),k.setValue(H,`batchingTexture`,i._matricesTexture,K),k.setOptional(H,i,`batchingIdTexture`),k.setValue(H,`batchingIdTexture`,i._indirectTexture,K),k.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(H,`batchingColorTexture`,i._colorsTexture,K));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&cr.update(i,n,T),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=(cf===null&&(cf=new er(sf,16,16,S,_),cf.name=`DFG_LUT`,cf.minFilter=h,cf.magFilter=h,cf.wrapS=et,cf.wrapT=et,cf.generateMipmaps=!1,cf.needsUpdate=!0),cf)),D){if(k.setValue(H,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ee,O),a&&r.fog===!0&&gn.refreshFogUniforms(ee,a),gn.refreshMaterialUniforms(ee,r,it,rt,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution,ee.probesIntensity.value=e.intensity}il.upload(H,_i(b),ee,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(il.upload(H,_i(b),ee,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(H,`center`,i.center),k.setValue(H,`modelViewMatrix`,i.modelViewMatrix),k.setValue(H,`normalMatrix`,i.normalMatrix),k.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dr.update(n,T),dr.bind(n,T)}}return T}(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;J.setup(i,r,s,n,c);let g,v=lr;if(c!==null&&(g=fn.get(c),(v=q).setIndex(g)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*an()),v.setMode(H.LINES)):v.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*an()),i.isLineSegments?v.setMode(H.LINES):i.isLineLoop?v.setMode(H.LINE_LOOP):v.setMode(H.LINE_STRIP)}else i.isPoints?v.setMode(H.POINTS):i.isSprite&&v.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(U.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?fn.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(f,m,t)}else v.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),j=ir.get(n),j.init(t),oe.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),F!==null&&F.updateLights(j.state.lightsArray),ht=this.localClippingEnabled,(mt=ar.init(this.clippingPlanes,ht))===!0&&ar.setGlobalState(this.clippingPlanes,t),F!==null&&or.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ti(o,n,t,e),r.add(o)}else ti(i,n,t,e),r.add(i)}}),j=oe.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}U.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ni=null;function ri(){ai.stop()}function ii(){ai.start()}let ai=new fr;function X(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pt:ft;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_t);let i=mn.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,tn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pt:ft;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere.center)),tn.applyMatrix4(e.matrixWorld).applyMatrix4(_t)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,tn.z,s,t)}}else a.visible&&ne.push(e,i,a,n,tn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)X(i[e],t,n,r)}function oi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),mt===!0&&ar.setGlobalState(N.clippingPlanes,n),r&&W.viewport(R.copy(r)),i.length>0&&ci(i,t,n),a.length>0&&ci(a,t,n),o.length>0&&ci(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function si(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=U.has(`EXT_color_buffer_half_float`)||U.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new gt(1,1,{generateMipmaps:!0,type:e?_:pe,minFilter:se,samples:Math.max(4,cn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||R;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(tt),(nt=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),rn&&sr.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),mt===!0&&ar.setGlobalState(N.clippingPlanes,r),ci(e,n,r),K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a),U.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,li(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(tt,nt),d!==void 0&&(r.viewport=d),N.toneMapping=u}function ci(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&li(o,t,n,s,l,c)}}function li(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function hi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gi(e,t,n){t.isScene!==!0&&(t=nn);let r=G.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=hn.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=hn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ei),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ea(e,s),d}else s.uniforms=hn.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=hn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ar.uniform),ea(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hi(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function _i(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=il.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ea(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ta(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=cn.textureFormatReadable(e.format),t.__typeReadable=cn.textureTypeReadable(e.type)),t}ai.setAnimationLoop(function(e){ni&&ni(e)}),typeof self<`u`&&ai.setContext(self),this.setAnimationLoop=function(e){ni=e,mr.setAnimationLoop(e),e===null?ai.stop():ai.start()},mr.addEventListener(`sessionstart`,ri),mr.addEventListener(`sessionend`,ii),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){A(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ce===!0)return;F!==null&&F.renderStart(e,t);let n=mr.enabled===!0&&mr.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mr.enabled===!0&&mr.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(mr.cameraAutoUpdate===!0&&mr.updateCamera(t),t=mr.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),j=ir.get(e,oe.length),j.init(t),j.state.textureUnits=K.getTextureUnits(),oe.push(j),_t.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pt.setFromArrayCamera(t):ft.setFromProjectionMatrix(_t,ee,t.reversedDepth),ht=this.localClippingEnabled,mt=ar.init(this.clippingPlanes,ht),ne=nr.get(e,ie.length),ne.init(),ie.push(ne),this.info.render.frame++,mr.enabled===!0&&mr.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&X(e,t,-1/0,N.sortObjects)}X(e,t,0,N.sortObjects),ne.finish(),F!==null&&F.updateLights(j.state.lightsArray),N.sortObjects===!0&&ne.sort(at,st),(rn=mr.enabled===!1||mr.isPresenting===!1||mr.hasDepthSensing()===!1)&&sr.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ar.beginShadows();let i=j.state.shadowsArray;if(or.render(i,e,t),mt===!0&&ar.endShadows(),(r&&M.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)si(n,r,e,i[t]);rn&&sr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];oi(ne,e,n,n.viewport)}}else r.length>0&&si(n,r,e,t),rn&&sr.render(e),oi(ne,e,t)}L!==null&&me===0&&(K.updateMultisampleRenderTarget(L),K.updateRenderTargetMipmap(L)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),J.resetDefaultState(),he=-1,ge=null,oe.pop(),oe.length>0?(j=oe[oe.length-1],K.setTextureUnits(j.state.textureUnits),mt===!0&&ar.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,ie.pop(),ne=ie.length>0?ie[ie.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,fe=t,me=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),_e.copy(e.scissor),z=e.scissorTest,W.viewport(R),W.scissor(_e),W.setScissorTest(z),he=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),_e.copy(e.scissor),z=e.scissorTest}else R.copy(ct).multiplyScalar(it).round(),_e.copy(lt).multiplyScalar(it).round(),z=ut;if(n!==0&&(r=I),W.bindFramebuffer(H.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(R),W.scissor(_e),W.setScissorTest(z),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=G.get(e.textures[r]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){A(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(H.READ_FRAMEBUFFER);W.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=ta(o);if(u.__formatReadable===!1){A(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){A(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,ur.convert(c),ur.convert(l),a)}finally{W.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,o,s,c=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let l=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s]),Array.isArray(l)&&(l=l[0]),l){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let s=W.getBoundFramebuffer(H.READ_FRAMEBUFFER);W.bindFramebuffer(H.READ_FRAMEBUFFER,l);let u=e.textures[c],d=u.format,f=u.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+c);let p=ta(u);if(p.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(p.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let m=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,m),H.bufferData(H.PIXEL_PACK_BUFFER,o.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,ur.convert(d),ur.convert(f),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(H.READ_FRAMEBUFFER,s);let h=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await a(H,h,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,m),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,o),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(m),H.deleteSync(h),o}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),W.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ur.convert(t.format),_=ur.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=H.TEXTURE_2D),W.activeTexture(H.TEXTURE0),W.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(H.UNPACK_ROW_LENGTH),b=W.getParameter(H.UNPACK_IMAGE_HEIGHT),x=W.getParameter(H.UNPACK_SKIP_PIXELS),S=W.getParameter(H.UNPACK_SKIP_ROWS),C=W.getParameter(H.UNPACK_SKIP_IMAGES);W.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(H.UNPACK_SKIP_PIXELS,l),W.pixelStorei(H.UNPACK_SKIP_ROWS,u),W.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(H.READ_FRAMEBUFFER,ue),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(H.UNPACK_ROW_LENGTH,y),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(H.UNPACK_SKIP_PIXELS,x),W.pixelStorei(H.UNPACK_SKIP_ROWS,S),W.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){fe=0,me=0,L=null,W.reset(),J.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ee}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}},uf,Z=matchMedia(`(prefers-reduced-motion: reduce)`);function r(){if(uf)return!0;let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{antialias:!0,alpha:!1});return t?((uf=new lf({canvas:e,context:t,antialias:!0})).setSize(780,1352,!1),uf.toneMapping=4,uf.toneMappingExposure=1.04,uf.shadowMap.enabled=!0,uf.shadowMap.type=2,e.className=`arena`,e.setAttribute(`aria-hidden`,`true`),!0):!1}function Q(e,t,n){let r=uf.domElement;r.nextSibling!==e.canvas&&e.canvas.before(r);let i=e.getTransform();r.style.transform=i.e||i.f?`translate(`+i.e/2+`px,`+i.f/2+`px)`:``,uf.render(t,n)}function ff(e){let t=document.createElement(`canvas`);t.width=4,t.height=256;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,256);for(let[t,n]of e)r.addColorStop(t,n);n.fillStyle=r,n.fillRect(0,0,4,256);let i=new R(t);return i.colorSpace=dt,i}function pf(){let e=new on,t=new oe(0xfff1d6,2.25),n=new oe(0xffeeb5,1.45);return t.position.set(-220,480,320),n.position.set(160,220,-380),e.add(t,n,new C(0xfffaff,0xb8b8ff,1.72)),e}function mf(){let e=document.createElement(`canvas`);e.width=e.height=96;let t=e.getContext(`2d`),n=t.createRadialGradient(48,48,1,48,48,48);return n.addColorStop(0,`#2e0d24b8`),n.addColorStop(.48,`#45122084`),n.addColorStop(1,`#77230000`),t.fillStyle=n,t.fillRect(0,0,96,96),new F({map:new R(e),transparent:!0,depthWrite:!1})}function hf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new H;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=gf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=gf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function gf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ir:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new me(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var _f=new K({uniforms:{uLightDir:{value:new d(-.42,.78,.46).normalize()},uRimColor:{value:new V(`#fff7d6`)},uShadowTint:{value:new V(`#4d3c78`)}},vertexShader:`
    attribute vec3 color;
    varying vec3 vColor;
    varying vec3 vNormal;
    varying vec3 vViewPos;
    void main() {
      vColor = color;
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vViewPos = -mvPos.xyz;
      gl_Position = projectionMatrix * mvPos;
    }
  `,fragmentShader:`
    uniform vec3 uLightDir;
    uniform vec3 uRimColor;
    uniform vec3 uShadowTint;
    varying vec3 vColor;
    varying vec3 vNormal;
    varying vec3 vViewPos;
    void main() {
      vec3 N = normalize(vNormal);
      vec3 V = normalize(vViewPos);
      vec3 L = normalize(uLightDir);

      // Soft-stepped cel ramp: rich saturated colors in light, warm plum-navy shadows
      float ndl = dot(N, L);
      float lit = smoothstep(-0.22, 0.30, ndl);
      float bounce = max(0.0, N.y) * 0.08;
      vec3 shadowCol = vColor * mix(vec3(0.56, 0.54, 0.68), uShadowTint, 0.25);
      vec3 base = mix(shadowCol, vColor * (0.98 + bounce), lit);
      float luma = dot(base, vec3(0.299, 0.587, 0.114));
      base = mix(vec3(luma), base, 1.12);

      // Glossy toy-vinyl specular pop
      vec3 H = normalize(L + V);
      float spec = smoothstep(0.88, 0.96, max(0.0, dot(N, H))) * 0.18;

      // Crisp Fresnel rim glow to separate silhouettes from busy backgrounds
      float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.3);
      vec3 rim = uRimColor * fresnel * (0.10 + 0.14 * lit);

      gl_FragColor = vec4(base + vec3(spec) + rim, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `}),ep=new Map,tp=new mn(1,18,12),np=new ut,$=class{parts=[];part(e,t,n,r,i){let a=new V(t),o=new Float32Array(e.attributes.position.count*3);for(let e=0;e<o.length;e+=3)a.toArray(o,e);e.setAttribute(`color`,new ht(o,3)),this.parts.push(e.translate(n,r,i))}oval(e,t,n,r,i,a,o,s=0,c=0){this.part(tp.clone().scale(i,a,o).rotateZ(s).rotateX(c),e,t,n,r)}box(e,t,n,r,i,a,o,s=0){this.part(np.clone().scale(i,a,o).rotateY(s),e,t,n,r)}drum(e,t,n,r,i,a,o,s=24,c=0){this.part(new hn(i,a,o,s).rotateZ(c),e,t,n,r)}hoop(e,t,n,r,i,a,o=1){this.part(new rt(i,a,8,40).rotateX(-Math.PI/2).scale(1,1,o),e,t,n,r)}stroke(e,t,...n){let r=new _t(n.map(e=>new d(...e)));this.part(new cn(r,n.length*3,t,8,!1),e,0,0,0)}mesh(e=0){let t=this.parts.some(e=>!e.index),n=hf(this.parts.map(e=>{let n=t&&e.index?e.toNonIndexed():e;return n.deleteAttribute(`uv`),n}));this.parts=[];let r=new I(n,_f);if(e>0){let t=new I(n,function(e){let t=ep.get(e);return t||(t=function(e){return new K({side:1,uniforms:{uWidth:{value:e},uColor:{value:new V(`#101930`)}},vertexShader:`
      uniform float uWidth;
      void main() {
        vec3 extruded = position + normal * uWidth;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(extruded, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}(e),ep.set(e,t)),t}(e));r.add(t)}return r}},rp=Math.PI*2,ip=`#fff6da`,ap=`#16305b`,op=`#ff3426`,sp=`#ffba12`;function cp(){let e=new $,t=cr(62),n=[`#f34a31`,`#d44328`,`#db5436`,`#2388a3`],r=[`#fff0c6`,`#ffd28c`,`#fc8365`,`#72ddcf`,`#ffbb46`];e.box(`#768599`,0,-13,-381,800,16,138),e.box(`#ffe0ac`,0,-3,-381,800,6,138),e.box(`#e49c72`,0,-7,-311,800,3,3);for(let i=-8;i<=8;i++){let a=43*i,o=25+Math.floor(t()*3)*13,s=-358-t()*25,c=n[Math.floor(t()*n.length)];e.box(r[Math.floor(t()*r.length)],a,o/2,s,40,o,44),e.box(ip,a,o,s,43,3,47),e.box(c,a,o+2,s,44,3,48);for(let t=0;t<5;t++)e.box(c,a,o+4+t*2,s,42-t*4,3,44-t*6);e.box(ip,a+12,o+11,s,6,13,7);for(let t=9;t<o-4;t+=14)for(let n of[-12,0,12])e.box(ap,a+n,t,s+22,6,8,1),e.box(ip,a+n,t-4,s+23,8,1.6,2);for(let t=0;t<7;t++)e.box(t%2?ip:op,a-15+5*t,12,s+26,5,3,12);e.drum(`#5a4547`,a,-4,-312,4,4,12,10),i%2==0&&(e.drum(`#673d30`,a+15,6,-323,2,2,14,7),e.oval(`#219457`,a+15,20,-323,9,16,10),e.oval(`#74bb2d`,a+13,27,-322,7,11,8))}let i=-131,a=-342;e.drum(`#f2bf87`,i,30,a,20,23,70);for(let t=0;t<3;t++)e.box(ap,i,12+t*14,-320,4,8,1);e.drum(`#b87552`,i,54,a,26,21,8),e.drum(ip,i,60,a,26,26,5),e.drum(`#ffde97`,i,70,a,22,22,16);for(let t=0;t<14;t++){let n=rp*t/14;e.box(ap,i+22*Math.sin(n),70,a+22*Math.cos(n),4,9,1,n)}return e.drum(ap,i,79,a,26,26,4),e.drum(`#21739a`,i,98,a,1,26,37),e.drum(sp,i,118,a,1,2,9),e.mesh()}var lp=`#fffaf1`,up=`#21162c`,dp=`#ff8084`,fp=`#ff9b12`,pp=`#90341a`,mp=[`#f32227`,`#0871f0`,`#22b14f`,`#ff3f99`],hp=[fp,lp,`#85dd28`,lp],gp=[-1,1];function _p(){let e=new $;e.drum(`#ffcf18`,0,0,0,11.5,9.5,7,16),e.hoop(`#ffa608`,0,-2.5,0,9.6,1.3);for(let t=0;t<5;t++){let n=t*Math.PI*2/5,r=Math.sin(n)*10,i=Math.cos(n)*10;e.drum(`#ffdc29`,r,6,i,.8,3.6,8,8),e.oval(t%2?`#ff3c30`:`#4ce8ff`,r,10.5,i,2.3,2.3,2.3)}return e.mesh(.7)}function em(e,t=-.66){let n=new f,r=function(e){let t=new $,n=hp[e],r=e===2?lp:mp[e];if(t.oval(n,0,0,0,23,19,18),e===0){for(let e of gp){t.drum(fp,16*e,15,-1,1.6,10,21,12,-e*.26),t.oval(`#f0603c`,e*16.5,16,3,4.8,7,3,-e*.28);for(let n=0;n<2;n++)t.oval(pp,e*19,1-n*5,8,4.5,1.5,2,-e*.28);t.oval(pp,e*5.5,7.5,16.1,1.5,3,1,-e*.31)}t.oval(pp,0,7,16.6,1.7,4,1)}else if(e===1){t.oval(lp,4,16,-4,5,10,5,-.9),t.oval(lp,-4,16,-4,4,8,4,-.7);for(let e of gp)t.oval(`#abcdee`,e*19,-3,1,6,5,7,e*.5)}else if(e===3)for(let e of gp)t.oval(lp,12*e,22,-2,6.7,e===1?17:20,5,-e*.23),t.oval(`#ff8cad`,12.6*e,23,1.3,3.6,e===1?13:15,2,-e*.23);if(t.hoop(r,0,11,0,18.8,3.5,.79),t.hoop(r,0,13.4,0,17,1.65,.81),t.oval(r,-20,10,-4,5,5,5),t.oval(r,-26,13,-7,10,3.2,3.3,-.43),t.oval(r,-26,8,-8,8,3,3,.18),e===2){for(let e of gp)t.oval(n,11*e,9,10,11,12,10),t.oval(lp,10.5*e,10,14,8.3,9,7.6),t.oval(up,9.8*e,10,20,4.1,5.7,2.7),t.oval(lp,9.8*e-1.2,12,22.6,1.4,1.7,.8);t.oval(`#dfff91`,0,-8,9,18,10,9),t.stroke(up,1.1,[-12,-4,15.5],[-6,-7,17.9],[3,-7.5,18],[12,-4,15.5])}else{for(let e of gp)t.oval(up,e*8.8,1.5,16.4,3.3,5.4,2.1,e*.08),t.oval(lp,e*8.8-1,3.5,18.4,1.15,1.35,.65),t.oval(up,e*9.6,6.3,15.6,4.9,1.15,1.1,e*.28);if(e===1)t.oval(`#f88508`,0,-8,17,9,4.4,8),t.oval(`#75262e`,0,-5,18,10,2.5,9),t.oval(`#ffb80d`,0,-3,18,11,4.5,10),t.oval(`#ffb80d`,0,-5,25,4.7,4.5,4);else{t.oval(up,0,-9,15,7.5,6.2,3.4),t.oval(`#ff6470`,0,-12,17,4.8,2,1.2);for(let n of gp)t.oval(e===0?`#ffefc2`:lp,6*n,-5.9,15.1,8.4,5.7,5.2);if(t.oval(e===0?`#41212c`:dp,0,-3.4,20,3.3,2.35,2),e===0)for(let e of gp)t.stroke(up,.68,[12*e,-5,17],[18*e,-4,16],[24*e,-3,14]),t.stroke(up,.65,[12*e,-7,17],[19*e,-8.5,16],[22*e,-10,14])}}if(e!==0)for(let e of gp)t.oval(dp,15*e,-4,13.4,3,1.8,1.2);return t.mesh(.95)}(e),i=mp[e],a=new $;a.oval(i,0,18,0,13,14,11),a.hoop(lp,0,11,0,10.5,1.2,.9),a.oval(lp,0,18,10.5,4.5,4.5,1.1),a.oval(`#ffb300`,0,18,11.4,3.1,3.1,1),e===0?(a.stroke(fp,3.8,[0,12,-6],[12,10,-14],[22,13,-14],[25,25,-11]),a.oval(pp,25,25,-11,3.9,5,3.9),a.oval(pp,23.5,17,-13,4,2.6,4,-.38)):e===3&&a.oval(lp,0,10,-10,6,6,6),n.add(a.mesh(.9),r);let o=gp.map(t=>{a.oval(i,2*t,-2,0,5.6,7,6,t*.52),a.oval(hp[e],5*t,-6,2,5,6,5,t*.42),a.oval(lp,t*7,-8,5,6.5,6.8,7),a.oval(lp,t*4,-7,10,3.3,3.3,3.3);let r=a.mesh(.75);r.position.set(t*10,22,0),a.oval(i,0,-1,0,5.5,5.5,5.5),a.oval(e===1?`#ffaa0b`:lp,0,-5.5,3,6.8,5,9),a.oval(e===1?`#d96c05`:i,0,-8,3,6.8,2.6,9);let o=a.mesh(.75);return o.position.set(7.7*t,10,0),n.add(r,o),{s:t,arm:r,shoe:o}}),s=new f,c=new $;for(let e=0;e<3;e++){let t=e*Math.PI*2/3;c.oval(`#ffdf24`,Math.cos(t)*18,0,Math.sin(t)*18,4.6,4.6,2.6),c.oval(`#fff9c4`,Math.cos(t)*18,0,Math.sin(t)*18,2.4,2.4,3.4)}return s.add(c.mesh()),s.position.set(0,68,0),s.visible=!1,n.add(s),{body:n,pose:function(i,a,c,l,u,d,f){let p=Math.sin(i*20+e)*a,m=Math.abs(p)*3.4+Math.sin(i*5.2+e)*.9,h=1+.1*f-.18*l+.06*u,g=1+.11*l-.05*f;n.scale.set(g,h,g),n.rotation.set(.2*u-.17*f,c*.65,-c*.18+d*Math.sin(i*34)*.34),r.position.set(0,41+m-l*2.4,2+u*5),r.rotation.set(t+.2*l+.16*u-.16*f,c*.19,Math.sin(i*4.5+e)*.05-p*.06),s.visible=d>.08,s.visible&&(s.position.y=67+m,s.rotation.y=i*11,s.scale.setScalar(q(d*1.4,.3,1.15)));for(let{s:e,arm:t,shoe:n}of o)t.rotation.x=e*p*.92-.14-1.15*u,t.rotation.z=e*(.18+Math.cos(i*6)*.11+1.65*f+d*1.2+.32*l),n.rotation.x=e*p*.92+.38*u+e*f*.88,n.position.y=10+q(e*p,0,1)*4.4}}}var tm=195,nm=337,rm=new d,im=new f,am=new U(38.8,390/676,10,2200);function om(e,t,n){let r=im.localToWorld(rm.set(e,t,n)).project(am);return{x:tm*(1+r.x),y:338*(1-r.y)}}function sm(e,t,n){let r=new I(new nr(t-n,t,80),new F({color:e}));return r.rotation.x=-Math.PI/2,r}var cm;function lm(e,t,n,r,i,a,o,s,c){(cm??=function(){let e=pf(),t=function(){let e=new f,t=function(){let e=new $;e.oval(ip,0,4,0,49,10,16),e.oval(ap,0,2,0,49,5,16.4),e.box(ip,0,12,0,71,12,25),e.box(`#f49e31`,0,18,0,80,2.2,28),e.box(ip,5,22,0,52,7,21);for(let t=0;t<10;t++)e.box(ap,-31+7*t,13,12.6,4.5,5,1),t<7&&e.box(ap,-15+7*t,22,10.6,5,4,1);e.box(ip,4,26,0,58,1.7,24),e.drum(sp,-5,32,0,5,6,12),e.drum(ap,-5,38,0,5.8,5.8,4),e.drum(ap,22,34,0,.6,.8,16),e.box(op,17,40,0,10,6,1),e.oval(ip,18,40,1,1.7,1.7,.5),e.oval(op,17.3,40,1.3,1.4,1.4,.5);for(let t=0;t<3;t++)e.oval(`#c0ffff`,-34-8*t,0,9+4*t,36-6*t,1.2,3);return e.mesh()}(),n={value:0},r={value:164},i=new I(new z(1800,1800),new K({uniforms:{time:n,radius:r},vertexShader:`
      varying vec2 p;
      void main() {
        vec4 world=modelMatrix*vec4(position,1.);
        p=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      uniform float time, radius;
      varying vec2 p;
      void main() {
        float d=length(p);
        float a=sin(p.x*.051+time*1.4)+cos(p.y*.123+time*.93);
        float b=sin(p.x*.031+p.y*.133+time*1.2)+cos(p.x*.071-p.y*.17-time*1.6);
        vec3 c=mix(vec3(.03,.34,.71),vec3(.04,.86,.88),1.-smoothstep(-280.,370.,p.y));
        c+=.033*(a+b);
        c+=vec3(.025,.085,.08)*smoothstep(.65,.74,a-b);
        c+=vec3(.31,.23,.14)*smoothstep(2.77,2.85,a+b);
        c+=vec3(.60,.52,.31)*smoothstep(3.22,3.31,a+b);
        float foam=d-radius+3.*a+2.*b;
        c=mix(c,vec3(.83,1.,.97),.9*(1.-smoothstep(1.,2.,abs(foam-8.))));
        c=mix(c,vec3(.11,.82,.95),.5*(1.-smoothstep(.8,1.5,abs(foam-19.))));
        c=mix(c,vec3(.02,.23,.47),.68*(1.-smoothstep(radius-5.,radius+13.,length(p-vec2(7.,4.)))));
        c=mix(c,vec3(.04,.33,.51),.64*(1.-smoothstep(-289.,-273.,p.y+a*2.)));
        gl_FragColor=vec4(c,1.);
      }`}));i.rotation.x=-Math.PI/2,i.position.y=-19;let a=cp();a.scale.y=.8,a.position.z=22;let o=new $;o.box(`#86bb5a`,0,-9,-530,800,11,279);for(let e=-6;e<7;e++)o.oval(e%2?`#508b44`:`#58bb63`,e*38,7,-385,28,20,28);for(let e of[-165,165])o.box(`#e6eff4`,e,72,-520,12,164,12),o.box(ip,e,122,-520,24,5,12),o.box(op,e,156,-520,6,6,6);o.box(`#dbe9f0`,0,22,-520,560,7,8),o.stroke(ip,2.2,[-165,142,-520],[-82,72,-520],[0,48,-520],[82,72,-520],[165,142,-520]),e.add(i,a,t,o.mesh());let s=new $;s.oval(`#156db0`,0,2,0,24,7,11),s.oval(ip,0,5.5,0,23,3.5,10),s.box(op,0,7.5,0,32,2.5,14),s.box(ip,4,13,0,12,9,10),s.box(sp,4,18,0,14,2.2,11);let c=s.mesh();c.position.set(175,-18,-218),c.rotation.y=.42,e.add(c);let l=[[-169,-172],[173,-145],[-129,211],[114,228]].map(([t,n])=>{let r=new $;r.hoop(`#8afaf9`,0,0,0,15,1),r.drum(op,0,3,0,10,11,10),r.drum(ip,0,9,0,8,10,5),r.drum(op,0,15,0,4,8,7),r.oval(sp,0,19,0,3,3,3);let i=r.mesh();return i.position.set(t,-19,n),e.add(i),i}),u=new tt({color:`#ffffff`,transparent:!0,opacity:.72}),d=new mn(6,10,8),p=[0,1,2].map(()=>{let t=new I(d,u);return e.add(t),t}),m=new f,h=new $;h.oval(ip,0,0,0,9,4,4),h.oval(sp,10,-.5,0,4,2,2),m.add(h.mesh());let g=[-1,1].map(e=>{let t=new $;t.box(ip,0,0,e*8,5,1.4,16),t.box(`#b7d3eb`,-1,0,e*15,4,1.2,5);let n=t.mesh();return m.add(n),{s:e,wing:n}});return e.add(m),{group:e,update(e,i){r.value=i,n.value=e,t.position.set(-78+11*e,-18+Math.sin(e*3),-232),t.rotation.z=.038*Math.sin(e*2),t.rotation.y=-.14,c.position.y=-18+Math.sin(e*2.6+1.2)*1.8,c.rotation.z=.07*Math.sin(e*2.2+.7),c.rotation.x=.04*Math.cos(e*1.8),p.forEach((n,r)=>{let i=(e*.65+r/3)%1;n.position.set(t.position.x-5-i*26,22+i*24,t.position.z-i*6),n.scale.setScalar(.55+Math.sin(i*Math.PI)*1.15)});let a=e*.52;m.position.set(Math.cos(a)*168,92+Math.sin(e*1.9)*10,-140+Math.sin(a)*72),m.rotation.y=-a-Math.PI/2,g.forEach(({s:t,wing:n})=>{n.rotation.x=t*Math.sin(e*7.5)*.48}),l.forEach((t,n)=>{t.rotation.z=.18*Math.sin(e*2+n),t.position.y=-18+Math.sin(e*3+n)*2})}}}(),n=function(){let e=new f,t=new $,n=new I(new pn(159,96),new tt({map:function(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=cr(572);t.fillStyle=`#aa4a24`,t.fillRect(0,0,1024,1024),t.lineCap=`round`;for(let e=0;e<13;e++){let r=e*80;for(let i=-298+e%2*177;i<1024;i+=404){t.fillStyle=[`#ffbb5e`,`#ffcc77`,`#ffb355`,`#ffc368`][Math.floor(n()*4)],t.beginPath(),t.roundRect(i,r,400,76,7),t.fill(),t.fillStyle=`#ffe291`,t.fillRect(i+5,r,390,5),t.fillStyle=`#c356212e`,t.fillRect(i+4,r+68,392,8);for(let e=0;e<11;e++){let a=i+30+n()*238,o=r+10+n()*51;t.beginPath(),t.moveTo(a,o),t.bezierCurveTo(a+23,o-6,a+44,o+4,a+46+n()*56,o),t.lineWidth=2+3*n(),t.strokeStyle=e%2?`#ab52152a`:`#fff3ad57`,t.stroke()}for(let e of[15,385])for(let n of[17,59])t.beginPath(),t.arc(i+e,r+n,4,0,rp),t.fillStyle=`#aa5929`,t.fill()}}t.translate(512,512),t.rotate(.13),t.strokeStyle=`#fff6cbcf`,t.lineWidth=10;for(let e of[145,433])t.beginPath(),t.arc(0,0,e,0,rp),t.stroke();t.setLineDash([20,22]),t.lineWidth=6,t.beginPath(),t.arc(0,0,412,0,rp),t.stroke(),t.beginPath();for(let e=0;e<10;e++){let n=e*rp/10,r=e%2?57:115;t.lineTo(Math.sin(n)*r,-Math.cos(n)*r)}t.closePath(),t.fillStyle=`#fff6cad9`,t.fill();let r=t.createRadialGradient(0,0,435,0,0,512);r.addColorStop(0,`#ac351300`),r.addColorStop(1,`#792610a6`),t.fillStyle=r,t.fillRect(-610,-610,1220,1220);let i=new R(e);return i.colorSpace=dt,i.anisotropy=4,i}()}));n.rotation.x=-Math.PI/2,t.drum(ap,0,-12,0,163,159,21,96),t.hoop(sp,0,-14,0,161,2);for(let e=0;e<24;e++){let n=rp*e/24,r=new rt(157,9,12,6,rp/24+.001);if(t.part(r.rotateZ(n).rotateX(-Math.PI/2),e%2?ip:op,0,-5,0),e%3==0)for(let e of[-.016,.016]){let r=new rt(10,2.3,6,18);t.part(r.rotateY(n+e),`#f5bb61`,Math.cos(n+e)*157,-5,-Math.sin(n+e)*157)}}return e.add(n,t.mesh()),e}();e.background=ff([[0,`#1fa8ee`],[.52,`#6be0ff`],[1,`#dff9ff`]]),e.add(im,t.group),im.add(n);let r=new F({color:`#ff3b28`,transparent:!0,opacity:0}),i=new I(new nr(151,162,72),r);i.rotation.x=-Math.PI/2,i.position.y=1.6,im.add(i);let a=mf(),o=new mn(4.5,8,6),s=new F({color:`#ebffff`}),c=J.map((e,t)=>{let n=em(t),r=new I(new z(66,54),a);r.rotation.x=-Math.PI/2;let i=sm(e,22,2.6),c=sm(`#e8ffff`,34,6);c.visible=!1;let l=Array.from({length:6},()=>{let e=new I(o,s);return e.visible=!1,im.add(e),e}),u=sm(lr,34,4.5);u.visible=!1;let d=_p();return d.position.set(0,67,0),d.visible=!1,n.body.add(d),im.add(n.body,r,i,c,u),{...n,shade:r,foot:i,splash:c,drops:l,aura:u,crown:d}}),l=sm(ur,27,5),u=sm(lr,25.6,2.6);im.add(l,u);let d=J.map(()=>{let e=sm(`#e1ffff`,1,.035);return im.add(e),e});return{draw:function(a,o,s,f,p,m,h,g,_){let v=Z.matches,y=v?0:f,b=v?0:Math.max(0,1-f/.8)**3;am.position.set(0,738-b*48,576+b*117),am.lookAt(0,0,-8),t.update(y,p),im.rotation.set(.112*h,0,-.112*m),im.position.y=1.6*Math.sin(y*2),n.scale.set(p/164,1,p/164),i.scale.setScalar(p/164),r.opacity=f>6?.28+Math.abs(Math.sin(y*9))*.42:0;for(let[e,t]of d.entries()){let n=s[e];t.visible=!!n,n&&(t.position.set(n.x-tm,3,n.y-nm),t.scale.setScalar(n.r))}for(let e of o){let{body:t,pose:n,foot:r,shade:i,splash:a,drops:o,aura:s,crown:d}=c[e.id],p=q(or(e.vx,e.vy)/110,0,1),m=q(e.vx/120,-1,1),h=e.id!==_&&!e.air?q(1-(e.next-f)/.32,0,1):0,v=q(e.dash/.19,0,1),b=q(e.stun/.34,0,1),x=q((1.65-e.air)/.38,0,1),S=q(1-e.air/.39,0,1),C=e.air?1+.14*x-.87*S:1,w=(e.x-tm)*C,T=(e.y-nm)*C,E=e.air?Math.sin(Math.PI*(x+S)*.5):0,D=e.air?-44*(x-S)+27*Math.sin(Math.PI*x)+62*Math.sin(Math.PI*S):0;if(t.position.set(w,D,T),n(y,e.air?0:p,m,h,v,b,E),d.visible=e.id===g&&!e.air,d.visible&&(d.rotation.y=y*2.5,d.position.y=67+Math.sin(y*6)*2),e.air&&(t.rotation.z+=Math.sin(x*Math.PI)*1.8),i.position.set(w+4,.4,T-4),i.visible=!e.air,r.visible=!e.air&&e.id!==_,r.position.set(w,1,T),s.visible=!e.air&&(v>.05||h>.2),s.visible&&(s.position.set(w,1.4,T),s.scale.setScalar(v>0?1.15+(1-v)*.45:.85+h*.25)),a.visible=e.air>.82&&e.air<1.38,a.visible){let t=1-(e.air-.82)/.56;a.position.set(w,-16,T),a.scale.setScalar(.5+t*1.45),o.forEach((n,r)=>{n.visible=!0;let i=r*Math.PI*2/6+e.id,a=10+t*34;n.position.set(w+Math.cos(i)*a,-14+Math.sin(t*Math.PI)*42,T+Math.sin(i)*a),n.scale.setScalar(Math.max(.05,1-t*.75))})}else for(let e of o)e.visible=!1;e.id===_&&(l.visible=u.visible=!e.air,l.position.set(w,1,T),u.position.set(w,1.1,T),u.rotation.z=Math.PI/2,u.geometry.setDrawRange(0,Math.floor(80*q(1-e.cool/1.04,0,1))*6))}Q(a,e,am);for(let e of o){let{position:t}=c[e.id].body;if(e.id===_){let e=om(t.x,t.y+43,t.z);sr(a,q(e.x,20,370),Math.max(105,e.y-31-Math.sin(y*6)*2))}else if(!e.air&&e.next-f<.32){let n=or(e.aimX,e.aimY)||1,r=om(t.x,3,t.z),i=om(t.x+e.aimX*76/n,3,t.z+e.aimY*76/n);a.save(),a.translate(r.x,r.y),a.rotate(Math.atan2(i.y-r.y,i.x-r.x));let o=or(i.x-r.x,i.y-r.y);ar(a,[24,-4,o-15,-4,o-15,-10,o,0,o-15,10,o-15,4,24,4],`#ff3426`,2,`#fff9d9`),a.restore()}if(e.air>.85&&e.air<1.42){let n=om(t.x,-14,t.z);dr(a,n.x,n.y,18+20*(1.42-e.air),.2,2.94,`#e1ffff`,2.7)}}}}}()).draw(e,t,n,r,i,a,o,s,c)}function um(e,t,n=20){return om(e-tm,n,t-nm)}var dm=`#fffbe9`,fm=`#ee3426`,pm=`#153558`,mm=.29,hm=e=>(338-e)/Math.cos(mm),gm;function _m(...e){gm??=function(){let e=pf();e.background=ff([[0,`#1fa5ef`],[.54,`#6de0ff`],[1,`#fff1cf`]]),e.fog=new pt(0xffefd5,895,1490);let t=new he(-195,195,338,-338,1,2e3);t.position.set(0,800*Math.sin(mm),800*Math.cos(mm)),t.lookAt(0,0,0);let{near:n,far:r,clouds:i}=function(){let e=new $;for(let t=-3;t<5;t++){let n=t*134,r=25+Math.sin(t*19)*60;e.oval(dm,n,r,-490,58,10,15),e.oval(dm,n-22,r+10,-490,20,20,12),e.oval(dm,n+9,r+12,-490,23,26,16)}for(let t=0;t<5;t++){let n=t*62-120,r=2+Math.cos(t*4)*35;e.stroke(`#326999`,1.7,[n-11,r+3,-523],[n-4,r+3,-523],[n,r,-523],[n+4,r+4,-523],[n+11,r+5,-523])}let t=e.mesh(),n=-396;e.box(`#2889b9`,0,-130,n,830,9,4),e.box(dm,0,-126,n,830,3,6);for(let t=-2;t<=2;t++){let r=198*t+60;e.box(`#e5ecea`,r,-82,n,11,165,14),e.box(dm,r,-16,n,23,5,14),e.box(`#e43a29`,r,2,n,6,6,6);for(let t=0;t<18;t++){let i=t/18,a=108-312*i*(1-i);e.box(dm,r+11*t,-126+a/2,n,1.6,a,2)}e.stroke(dm,2,[r,-18,n],[r+49.5,-76.5,n],[r+99,-96,n],[r+148.5,-76.5,n],[r+198,-18,n])}e.box(`#26ace0`,0,-260,-382,890,207,45);for(let t=0;t<65;t++)e.box(`#82e9e6`,t*61%737-369,-162-t*7%67,-359,17+t*23%35,2,3);let r=e.mesh(),i=cp();i.scale.setScalar(1.33),i.position.set(0,-241,245);let a=new f;a.add(i);for(let t=-7;t<=7;t++)e.box(t%2?`#5682a1`:`#756785`,t*58,-387,-168,58,303,48);return a.add(e.mesh()),{near:a,far:r,clouds:t}}();e.add(n,r,i);let a=J.map((e,t)=>function(e){let t=new $,n=e===2,r=[`#ffc45c`,`#ff8553`,`#38beba`,`#ffdf90`][e];t.box(r,0,-223,-45,103,402,124);for(let n=0;n<5;n++){let r=-57-n*76;t.box(`#e4915d`,0,r-32,-42,106,4,124);for(let i of[-24,24])if(t.box(dm,i,r,18,32,47,6),t.box(pm,i,r,21,26,42,1),t.box(`#2876a3`,i,r-4,21.5,24,32,1),t.box(dm,i,r,23,2,42,2),t.box(dm,i,r+4,23,27,2,2),t.box(dm,i,r-23,22,37,5,12),(n+e)%3==1){t.box(`#c33e24`,i,r-17,26,32,9,10);for(let e of[-10,0,10])t.oval(`#119b55`,i+e,r-10,27,7,5,5),t.oval(e?fm:`#ffe63d`,i+e,r-6,32,3.5,3.5,3)}if(n%3==1){t.box(pm,0,r-9,36,98,3,3);for(let e=-45;e<=45;e+=9)t.box(pm,e,r-17,36,2,18,2);t.box(dm,0,r-28,27,102,5,26)}}t.box(`#803831`,0,-21,-44,110,7,132);let i=t.mesh();t.box(n?pm:`#aa3920`,0,-10,-45,112,15,136);for(let e=0;e<8;e++){let r=-49+14*e,i=n?e%2?dm:fm:e%2?`#ef4121`:`#ff6731`;t.box(i,r,-4,-45,14,8,137),n?t.oval(i,r,-10,25,7.3,11,4):(t.stroke(`#ff953b`,2.6,[r-6,-1,-114],[r-6,-1,24]),t.oval(i,r,-7,24,7.2,7,4),t.oval(`#ab3321`,r,-7,27,4.6,4.3,1.5))}let a=t.mesh(),o=new f;return o.add(i,a),{group:o,roof:a}}(t)),o=new $;o.box(`#ffc40a`,0,.6,-42,34,2,127);for(let e of[-17,17])o.box(dm,e,1,-42,2,2,127);let s=o.mesh(),c=a.map(()=>s.clone()),l=new $;l.box(fm,0,0,0,18,5,22),l.box(dm,14,0,0,14,5,22);let u=l.mesh(),d=Array.from({length:4},()=>{let t=u.clone();return t.visible=!1,e.add(t),t}),p=new $;p.oval(`#ffffff`,0,0,0,7,6,7);let m=p.mesh(),h=a.map(()=>{let t=m.clone();return e.add(t),t}),g=Array.from({length:3},(t,n)=>{let r=new f,i=new $;i.oval(dm,0,0,0,8,4.5,4),i.oval(`#ffb512`,9,0,0,3.5,2,2),r.add(i.mesh());let a=[-1,1].map(e=>{let t=new $;t.box(dm,0,0,e*8,6,1.8,16);let n=t.mesh();return r.add(n),{s:e,w:n}});return r.position.set(-160+n*150,148+n*24,-220-n*35),e.add(r),{g:r,wings:a,i:n}}),_=mf(),v=J.map((t,n)=>{let r=em(n,-.23),i=_p();i.position.set(0,67,0),i.visible=!1,r.body.add(i);let o=new I(new z(49,40),_);return o.rotation.x=-Math.PI/2,e.add(r.body,o,a[n].group,c[n]),{...r,shade:o,crown:i}});return(o,s,l,u,f,p=-1)=>{let m=Z.matches;i.position.x=m?0:-f*2,g.forEach(({g:e,wings:t,i:n})=>{e.position.x=-230+(f*(38+n*10)+n*170)%480,e.position.y=148+n*22+Math.sin(f*2.5+n*2)*8,t.forEach(({s:e,w:t})=>{t.rotation.x=e*(m?.2:Math.sin(f*9+n*1.7)*.55)})}),n.position.x=-u*.048,r.position.x=-u*.021;for(let[e,t]of a.entries())t.group.visible=!1,c[e].visible=!1,h[e].visible=!1;for(let e of d)e.visible=!1;s.forEach((e,t)=>{let n=e.x-u;if(n<-78||n>468)return;let r=t%4,i=a[r];i.group.visible=!0,i.group.position.set(n-195,hm(e.y),0),i.group.scale.x=e.w/112;let o=e.crash>f;if(i.roof.visible=c[r].visible=!o,o){let t=1-(e.crash-f)/.84;d.forEach((e,n)=>{let r=n%2?1:-1;e.visible=!0,e.position.set(i.group.position.x+r*(18+t*(42+n*14)),i.group.position.y-t*t*95+t*28,-20-n*18),e.rotation.set(t*5*r,t*3,t*7*r)})}c[r].position.copy(i.group.position),c[r].scale.set(1+(m?0:Math.sin(f*5+t)*.045),1,1);let s=h[r];if(s.visible=!m&&!e.tent,s.visible){let e=(f*.55+t*.37)%1;s.position.set(i.group.position.x+24-e*14,i.group.position.y+8+e*46,-86),s.scale.setScalar(Math.max(.01,Math.sin(e*Math.PI)*(.7+e*.7)))}});for(let e of l){let{body:t,shade:n,pose:r,crown:i}=v[e.id],a=-e.id*27;t.position.set(e.x-u-195,hm(e.y),a),t.visible=t.position.x>-240&&t.position.x<240;let o=Math.sin(Math.PI*e.jump);r(m?0:f,o,.84,e.hold/.79,0,0,e.fall?1:o),e.fall&&(t.rotation.z=(e.fall-.82)*9),t.rotation.y+=.27,i.visible=e.id===p&&!e.fall,i.visible&&(i.rotation.y=(m?0:f)*2.5,i.position.y=67+Math.sin((m?0:f)*6)*2),n.visible=t.visible&&!e.jump&&!e.fall,n.position.copy(t.position),n.position.y+=2.5}Q(o,e,t)}}(),gm(...e)}var eh=`#fffef3`,th=`#132348`,nh=`#ffbd16`,rh=620,ih=.39,ah;function oh(e,t){ah??=function(){let e=pf();e.background=ff([[0,`#1fa6ee`],[.52,`#64dcff`],[1,`#dff9ff`]]);let t=new U(Math.atan(338/rh)*360/Math.PI,390/676,5,1800);t.position.set(0,rh*Math.sin(ih)-88*Math.cos(ih),rh*Math.cos(ih)+88*Math.sin(ih)),t.rotation.x=-.39,t.updateMatrixWorld();let n=mf(),r=function(){let e=new $;e.oval(eh,0,0,0,13,13,13);let t=new j().attributes.position,n=[];for(let r=0;r<t.count;r++){let i=new d().fromBufferAttribute(t,r);if(n.some(e=>e.distanceTo(i)<.01))continue;n.push(i);let a=new en().setFromUnitVectors(new d(0,1,0),i.normalize()),o=new hn(4.8,5.2,1.2,5);e.part(o.translate(0,12.6,0).applyQuaternion(a),th,0,0,0);for(let t of n){let n=t.distanceTo(i);if(n<.1||n>1.11)continue;let r=t.clone().add(i).normalize().multiplyScalar(13);e.stroke(th,.32,t.clone().multiplyScalar(13).toArray(),r.toArray(),i.clone().multiplyScalar(13).toArray())}}return e.mesh(.85)}(),i=new f,a=new I(new z(44,38),n),o=new I(new z(107,60),n);a.rotation.x=o.rotation.x=-Math.PI/2;let s=J.map((e,t)=>{let n=em(t,-.14);return i.add(n.body),n});i.scale.setScalar(1.45);let{pitchMesh:c,standsMesh:l,lightsMesh:u,flags:p}=function(){let e=new $;for(let t=0;t<18;t++)e.box(t%2?`#32bd65`:`#24ad57`,0,-3,t*48-174,1400,6,48);e.box(eh,0,.2,0,914,.5,4);for(let t of[-1,1]){e.box(eh,t*183,.2,78,4,.5,156),e.drum(eh,t*162,60,0,4.3,4.3,120),e.drum(`#d1e7f5`,t*162,62,-54,3,3,124),e.box(eh,t*162,119,-27,5,5,54);for(let n=0;n<6;n++)e.box(`#d1e7f5`,t*162,60,-n*10,1,120,1)}e.box(eh,0,.2,156,370,.5,4),e.hoop(eh,0,0,396,51,1.1);let t=cr(216);for(let n=0;n<460;n++)e.box(n%2?`#62cc65`:`#1a975a`,t()*420-210,.04,t()*430,1.8+t()*4,.08,1.45);e.box(th,0,60,-62,341,129,4);for(let t=-10;t<=10;t++)e.box(`#739dbd`,t*16,60,-54,1.4,120,1),e.box(`#bbcadd`,t*16,119,-26,1,1,54);for(let t=0;t<9;t++){e.box(`#89b2c4`,0,15*t,-54,325,1.2,1.2);for(let n of[-1,1])e.box(`#bbddea`,n*162,15*t,-27,1,1,54)}e.drum(eh,0,120,0,4.5,4.5,332,16,Math.PI/2),e.box(`#165291`,0,15,-154,820,30,8),e.box(nh,0,30,-154,820,4,8);let n=e.mesh(),r=new $,i=cr(817),a=[`#ff5141`,`#ffdf4f`,`#1265cb`,eh,`#2ba6ea`,`#ff904a`];for(let e=0;e<7;e++){let t=31+e*17,n=-189-e*22;r.box(th,0,t-14,n,860,28,32),r.box(`#255783`,0,t+2,n,860,3,32);for(let o=0;o<38;o++){let s=(o-19)*19+e%2*8;r.drum(a[Math.floor(i()*a.length)],s,t+5,n,6,9,12,8);let c=t+14+i()*4;r.drum(i()<.4?`#b55839`:`#ffbd80`,s,c,n,6,6.8,10,8),r.drum(i()<.65?th:nh,s,c+6,n,4,7.5,5,8);for(let e of[-1,1])r.box(th,s+e*2.6,c,n+6,1.4,2.7,1.5)}}let o=r.mesh(),s=new $,c=[`#ffcf75`,`#ff926b`,`#7fdcd2`,`#ffe9aa`];for(let e=-5;e<=5;e++){let t=e*82,n=74+Math.abs(e*37)%3*26;s.box(c[Math.abs(e)%4],t,148+n/2,-418,66,n,42),s.box(`#dd482c`,t,151+n,-418,72,10,46);for(let e=166;e<142+n;e+=24)for(let n of[-16,16])s.box(th,t+n,e,-396,12,14,2)}for(let e of[-1,1]){s.box(th,e*186,163,-350,9,106,10),s.box(th,e*186,214,-350,83,34,8);for(let t=-2;t<=2;t++)for(let n of[-7,7])s.box(eh,e*186+t*15,214+n,-344,11,10,6)}s.stroke(eh,2,[-186,212,-348],[-90,192,-348],[0,184,-348],[90,192,-348],[186,212,-348]);let l=[`#ff4035`,nh,`#28d2f5`,`#52e066`,eh];for(let e=-5;e<=5;e++){let t=e*30,n=184+t*t/1280;s.box(l[Math.abs(e)%l.length],t,n-9,-347,14,14,2,Math.PI/4)}return{pitchMesh:n,standsMesh:o,lightsMesh:s.mesh(),flags:[-1,1].map(e=>{let t=new f;t.position.set(e*212,0,2);let n=new $;return n.drum(eh,0,24,0,1.8,1.8,48,8),n.box(`#ff4035`,e*10,41,0,20,12,1.6),n.box(nh,e*10,41,.4,8,12,1.6),t.add(n.mesh()),{d:e,fg:t}})}}(),m=[`#ffdc29`,`#ff473d`,`#4ce8ff`,`#fff9e6`,`#72eb46`],h=new z(10,14),g=Array.from({length:16},(t,n)=>{let r=new I(h,new F({color:m[n%m.length]}));return r.visible=!1,e.add(r),r}),_=new mn(8,8,6),v=new F({color:`#ffea66`,transparent:!0,opacity:.45}),y=Array.from({length:4},()=>{let t=new I(_,v);return t.visible=!1,e.add(t),t}),b=[];e.add(c,l,u,r,a,o,i),p.forEach(({fg:t})=>e.add(t));let x=rh*Math.sin(ih)-88*Math.cos(ih),S=rh*Math.cos(ih)+88*Math.sin(ih);return(n,c)=>{let u=Z.matches?0:c.time,d=Z.matches?0:c.progress*38,f=Z.matches?0:(c.x-195)*.08*c.progress;t.position.set(f,x-d*Math.sin(ih),S-d*Math.cos(ih)),t.updateMatrixWorld(),l.position.y=c.scored?Math.abs(Math.sin(u*16))*10:Math.sin(u*3.5)*1.4,p.forEach(({d:e,fg:t})=>{t.rotation.y=Math.sin(u*6.5+e)*.28}),g.forEach((e,t)=>{let n=!Z.matches&&c.scored&&!c.save;if(e.visible=n,!n)return;let r=(u*1.4+t*.19)%1,i=(t-7.5)*24;e.position.set(i*(.4+r*.8),42+Math.sin(r*Math.PI)*155,-72-t%3*16),e.rotation.set(u*6+t,u*8+t*2,u*5)});let m=c.scored?+!!c.save:Math.max(.27,c.progress),h=(c.x-c.kx)/65;i.position.set(c.kx-195,0,0),o.position.set(c.kx-195,1,0),s.forEach(({body:e,pose:t},n)=>{e.visible=n===c.keeper,e.visible&&(t(u,.17,.11*Math.sin(u*4),1-m,0,c.scored&&!c.save?.68:0,m*.94),e.rotation.z-=Math.max(-.42,Math.min(.42,h))*(c.scored?0:m))}),r.visible=a.visible=c.visible;let _=c.save?13:13+17*c.progress+19*Math.sin(Math.PI*c.progress),v=(t.position.y-_)/(Math.sin(ih)+(c.y-338)*Math.cos(ih)/rh);if(r.position.set((c.x-195)*v/rh,(338-c.y)*v/rh,-v),t.localToWorld(r.position),r.rotation.set(-c.progress*14,c.progress*4.5,c.progress*5.5),a.position.set(r.position.x,1,r.position.z),c.progress>.04&&!c.scored&&c.visible&&!Z.matches)b.unshift(r.position.clone()),b.length>y.length+1&&b.pop(),y.forEach((e,t)=>{let n=b[t+1];e.visible=!!n,n&&(e.position.copy(n),e.scale.setScalar(.85-t*.17))});else{b.length=0;for(let e of y)e.visible=!1}Q(n,e,t)}}(),ah(e,t)}var sh=1050,ch=`#fff7df`,lh=`#142342`,uh=`#ffd624`,dh=`#f0392c`,fh=`#4dd648`,ph=`#ff8614`;function mh(e,t,n){let r=new _e;for(let n=0;n<10;n++){let i=n*Math.PI/5,a=n%2?t:e,o=Math.sin(i)*a,s=Math.cos(i)*a;n===0?r.moveTo(o,s):r.lineTo(o,s)}r.closePath();let i=new k(r,{depth:n,bevelEnabled:!0,bevelSize:.7,bevelThickness:.7,bevelSegments:2});return i.translate(0,0,-n/2),i}function hh(e){let t=new $;switch(e){case 0:t.oval(`#f42c24`,-5,-2,0,18,21,18,.08),t.oval(`#ff3c30`,5,-2,0,18,21,18,-.08),t.oval(`#ffa38c`,-10,6,13,4.5,7,3.2,.35),t.stroke(`#522b1d`,2.4,[0,14,0],[1,21,0],[4,27,1]),t.oval(fh,10,21,2,10,5.2,3.2,.32);break;case 1:t.oval(`#62ecff`,-4,0,0,22,15,13),t.oval(`#229cd8`,-2,12,-1,10,6,4,-.2),t.oval(`#229cd8`,21,7,0,11,7,4,.55),t.oval(`#229cd8`,21,-7,0,11,7,4,-.55),t.oval(`#1e8ac7`,-2,-5,11,7,4.2,3,-.3),t.oval(ch,-13,4,9.5,5.2,5.2,3.5),t.oval(lh,-14.2,4,12.2,2.7,2.8,1.8),t.stroke(`#134f78`,1.4,[-3,6,11],[2,0,12],[-3,-6,11]);break;case 2:t.oval(`#ffe422`,0,0,0,23,16,16,.55),t.oval(`#ffd116`,-19,-11,0,6,5,5,.55),t.oval(`#ffd116`,19,11,0,6,5,5,.55),t.oval(`#fff9b8`,-6,7,12,8,3.5,3,.55),t.oval(fh,8,18,2,10.5,5,3.2,-.28);break;case 3:{let e=new _e;e.absarc(0,8,27,Math.PI,Math.PI*2,!1),e.closePath();let n=new k(e,{depth:12,bevelEnabled:!0,bevelSize:1.2,bevelThickness:1.2,bevelSegments:2});n.translate(0,0,-6),t.part(n,`#25ab4c`,0,0,0);let r=new _e;r.absarc(0,8,22.8,Math.PI,Math.PI*2,!1),r.closePath();let i=new k(r,{depth:13.4,bevelEnabled:!1});i.translate(0,0,-6.7),t.part(i,ch,0,0,0);let a=new _e;a.absarc(0,8,20.2,Math.PI,Math.PI*2,!1),a.closePath();let o=new k(a,{depth:14.4,bevelEnabled:!1});o.translate(0,0,-7.2),t.part(o,`#ff3546`,0,0,0);for(let[e,n]of[[-10,-2],[0,-6],[10,-2],[-5,2],[5,2]])t.oval(lh,e,n,7.6,1.9,3,1.4,e*.04);break}case 4:t.stroke(`#ffe01e`,7.2,[-20,6,0],[-10,-10,2],[4,-12,3],[16,-2,1],[20,14,-1]),t.stroke(`#fff79e`,2.4,[-14,0,6],[-2,-9,7],[11,-3,6]),t.oval(`#59321b`,20,17,-1,3.6,4.4,3.6),t.oval(`#59321b`,-21,8,0,3,3,3);break;case 5:{let e=new _e;e.moveTo(-23,-15),e.lineTo(24,-11),e.lineTo(8,20),e.closePath();let n=new k(e,{depth:16,bevelEnabled:!0,bevelSize:1.5,bevelThickness:1.5,bevelSegments:2});n.translate(0,0,-8),t.part(n,`#ffc91c`,0,0,0);for(let[e,n,r]of[[-10,-7,4.3],[3,-5,5],[14,-4,3.6],[3,7,3.8]])t.oval(`#e6820e`,e,n,9.2,r,r,2.2);break}case 6:t.oval(`#7d3ea8`,-4,-5,0,15,22,15,-.58),t.oval(`#914ec0`,8,9,0,11,14,11,-.58),t.oval(`#c99cf0`,-10,-5,11,3.6,7.5,2.8,-.58),t.drum(fh,12,16,0,5,11,8,8,-.58),t.stroke(`#248c3c`,2.4,[13,18,0],[18,24,0],[15,29,0]);break;case 7:t.stroke(`#2d7a36`,2.1,[-12,-4,0],[-6,10,0],[2,22,0]),t.stroke(`#2d7a36`,2.1,[12,-4,0],[9,10,0],[2,22,0]),t.oval(fh,11,20,2,10,4.8,3,-.35);for(let e of[-1,1])t.oval(`#e61d46`,e*12,-10,1,12.5,12.5,12.5),t.oval(`#ff9db3`,e*12-4,-5,10.5,3.2,3.2,2.2);break;case 8:t.drum(ph,-3,-3,0,13.5,2.2,42,14,-.52),t.oval(`#ffb347`,-6,0,9,3,10,2.5,-.52);for(let e of[-6,2,9])t.box(`#c74d0b`,-1+e*.48,e,8.8-Math.abs(e)*.15,9,1.8,2.4,0);for(let e of[-.95,-.52,-.1])t.oval(fh,11+Math.sin(e)*6,19+Math.cos(e)*6,0,4.2,12,4,e)}let n=t.mesh(.85);return n.rotation.set(.22,-.24,0),n}var gh;function _h(e,t){gh??=function(){let e=new on;e.background=new V(`#132044`);let t=new oe(0xfff1d6,2.2);t.position.set(-140,220,420);let n=new oe(0xffd278,.95);n.position.set(80,160,340);let r=new C(0xeef6ff,6437722,1.45);e.add(t,n,r,new rn(3812170,.35));let i=new U(Math.atan(338/sh)*360/Math.PI,390/676,20,2200);i.position.set(0,0,sh),i.lookAt(0,0,0);let a=function(){let e=new f,t=document.createElement(`canvas`);t.width=64,t.height=256;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,`#0c1c42`),r.addColorStop(.55,`#2b316b`),r.addColorStop(1,`#7a5492`),n.fillStyle=r,n.fillRect(0,0,64,256);let i=new R(t);i.colorSpace=dt;let a=new I(new z(540,280),new F({map:i}));a.position.set(0,240,-140),e.add(a);let o=new $,s=cr(404);for(let e=-8;e<=8;e++){let t=30+Math.floor(s()*44);o.box(`#354f7a`,e*32,132+t/2,-110,31,t,14);for(let n=-1;n<=1;n++)s()>.35&&o.box(`#ffe89a`,e*32+n*8,142+s()*(t-14),-102,4,6,1)}o.drum(`#4e6288`,112,178,-95,13,15,76,12),o.drum(`#344568`,112,224,-95,1.5,17,26,12);for(let e=-1;e<=1;e++)o.box(`#ffe58c`,112+e*5.5,204,-81,3,6,1);o.oval(`#fff2b2`,-138,266,-125,14,14,2),o.oval(`#152452`,-131,270,-122,12,12,2);for(let e=0;e<22;e++)o.oval(`#fff8d4`,(s()-.5)*380,200+s()*115,-130,1.9,1.9,1);let c=new I(new z(470,520),new tt({map:function(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`),n=cr(913);t.fillStyle=`#53251f`,t.fillRect(0,0,512,512);for(let e=0;e<10;e++){let r=e*52;t.fillStyle=e%2?`#8f432b`:`#a34f31`,t.fillRect(0,r+2,512,48),t.fillStyle=`#cf784f55`,t.fillRect(0,r+3,512,4),t.fillStyle=`#3d191566`,t.fillRect(0,r+45,512,5);for(let e=0;e<14;e++){let i=n()*480,a=r+8+n()*34;t.fillStyle=e%2?`#6b2c1d40`:`#f4ae7838`,t.fillRect(i,a,32+n()*74,2)}for(let e of[18,494])t.beginPath(),t.arc(e,r+26,4.2,0,Math.PI*2),t.fillStyle=`#ffbe6e`,t.fill(),t.strokeStyle=`#471d18`,t.lineWidth=1.5,t.stroke()}let r=t.createRadialGradient(256,250,30,256,250,290);r.addColorStop(0,`#ffd88438`),r.addColorStop(1,`#12081675`),t.fillStyle=r,t.fillRect(0,0,512,512);let i=new R(e);return i.colorSpace=dt,i}()}));c.position.set(0,-104,-36),e.add(c),o.box(`#6a2f22`,0,154,-28,460,14,20),o.box(`#b55c39`,0,160,-24,460,6,22);for(let e=-5;e<=5;e++){let t=e*40,n=e%2?dh:ch;o.box(n,t,276,14,40,34,28),o.oval(n,t,258,22,20,10,10)}o.box(`#5a201b`,0,294,12,460,8,32),e.add(o.mesh());let l=[],u=[],d=new F({color:`#fff5b8`}),p=new F({color:`#ffcb47`,transparent:!0,opacity:.34}),m=new $;m.stroke(`#2c1f2e`,1.4,[-210,258,26],[-100,251,28],[0,248,28],[100,251,28],[210,258,26]),e.add(m.mesh());for(let t=-4;t<=4;t++){let n=t*44,r=247+Math.abs(t)*2.1,i=new I(mh(5,3.8,3.5),d);i.position.set(n,r,30);let a=new I(new z(22,22),p);a.position.set(n,r,27),e.add(i,a),l.push(i),u.push(a)}let h=[];for(let[t,n,r]of[[-1,`#ff5940`,`#ffd84a`],[1,`#32d9f0`,`#ffe45e`]]){let i=new f;i.position.set(t*176,258,34);let a=new $;a.box(`#2c1d24`,0,-10,0,2,20,2),a.drum(`#d99728`,0,-22,0,4,8,5,10),a.oval(n,0,-33,0,10,12,10),a.hoop(r,0,-33,0,10.3,1.4),a.drum(`#d99728`,0,-45,0,7,3,5,10),a.oval(`#ffd84a`,0,-50,0,3,4,3),i.add(a.mesh()),e.add(i),h.push(i)}return{group:e,bulbs:l,halos:u,lanterns:h}}();e.add(a.group);let o=function(){let e=new $;return e.box(`#162442`,0,200,-4,350,76,12),e.box(`#fff4cc`,0,200,0,342,68,10),e.box(`#e3bc7c`,0,169,4,342,6,12),e.mesh()}();e.add(o);let s=[0,1,2].map(()=>{let t=new f,n=Array.from({length:9},(e,n)=>{let r=hh(n);return r.visible=!1,t.add(r),r});return e.add(t),{slot:t,meshes:n}}),c=new f;c.position.set(0,-11,-12);let l=new f,u=new $;u.drum(`#6b3222`,0,0,0,182,186,14,48),u.hoop(uh,0,6,0,181,3.6),u.hoop(`#d88749`,0,7,0,174,2.2);let d=u.mesh();d.rotation.x=Math.PI/2,d.position.z=-12,l.add(d),c.add(l);let p=new tt({map:function(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#22406a`,t.fillRect(0,0,128,128),t.strokeStyle=`#4682b4`,t.lineWidth=6,t.strokeRect(10,10,108,108),t.font=`1000 76px "Nunito Variable", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineWidth=8,t.strokeStyle=`#0f1f3a`,t.strokeText(`?`,64,68),t.fillStyle=`#8ad0f7`,t.fillText(`?`,64,68);let n=new R(e);return n.colorSpace=dt,n}()}),m=new I(mh(12.5,6.2,4),new B({color:uh,emissive:`#8f5900`,emissiveIntensity:.35,shininess:48})),h=Array.from({length:9},(e,t)=>{let n=function(e){let t=new f,n=new $;n.box(lh,0,-2,-6,100,100,18),n.box(`#8d4727`,0,0,-2,95,95,16),n.box(`#c7753e`,0,0,3,91,91,6),t.add(n.mesh());let r=new B({color:`#fff4cc`,shininess:18}),i=new I(new z(81,81),r);i.position.set(0,0,6.5),t.add(i);let a=document.createElement(`canvas`);a.width=a.height=64;let o=a.getContext(`2d`),s=o.createRadialGradient(32,32,2,32,32,30);s.addColorStop(0,`#5a2e1460`),s.addColorStop(1,`#5a2e1400`),o.fillStyle=s,o.fillRect(0,0,64,64);let c=new I(new z(56,46),new F({map:new R(a),transparent:!0,depthWrite:!1}));c.position.set(3,-5,7.2),t.add(c);let l=new f,u=new $;u.box(`#1b3358`,0,0,0,91,91,8),u.box(`#3e77a8`,0,42,4,86,4,2),u.box(`#3e77a8`,0,-42,4,86,4,2),u.box(`#3e77a8`,-42,0,4,4,86,2),u.box(`#3e77a8`,42,0,4,4,86,2);let d=new I(new z(74,74),e);d.position.set(0,0,4.6),l.add(u.mesh(),d),l.position.set(0,0,11),t.add(l);let p=new f;return p.position.set(0,0,16),t.add(p),{root:t,cushionMat:r,foodShadow:c,lid:l,holder:p,flip:1}}(p),r=t%3*109-109,i=-(Math.floor(t/3)*109-109);n.root.position.set(r,i,12);let a=Array.from({length:9},(e,t)=>{let r=hh(t);return r.visible=!1,n.holder.add(r),r});return t===0&&(m.position.set(-33,33,18),n.root.add(m)),c.add(n.root),{...n,meshes:a}});e.add(c);let g=new V(`#fff4cc`),_=new V(`#bcf587`),v=new V(`#ff998a`),y=new V(`#213d66`);return(t,r)=>{let o=Z.matches,l=o?0:r.time;c.rotation.z=-r.spin,n.intensity=(r.rotating?1.35:.95)+Math.sin(l*5)*.08,a.bulbs.forEach((e,t)=>{let n=1+Math.sin(l*4.5+t*1.1)*.1;e.scale.setScalar(n),a.halos[t].scale.setScalar(n*(r.rotating?1.38:1.15))}),a.lanterns.forEach((e,t)=>{e.rotation.z=Math.sin(l*2.4+t*2.2)*.09});let u=1-16/sh;s.forEach(({slot:e,meshes:t},n)=>{let i=n<r.order.length;if(e.visible=i,!i)return;let a=r.hard?129+n*82:160+n*99;e.position.set((a-195)*u,200*u,16),e.scale.setScalar(.84*u);let o=r.order[n];t.forEach((e,t)=>{e.visible=t===o,e.visible&&(e.rotation.y=-.22+Math.sin(l*2.6+n)*.22,e.position.y=Math.sin(l*3.8+n*1.4)*1.8)})});for(let e=0;e<9;e++){let t=h[e],n=r.picked.includes(e),i=r.bad===e,a=r.show||n||i,s=+!!a;t.flip=o?s:q(t.flip+(s-t.flip)*.28,0,1),t.cushionMat.color.copy(n?_:i?v:a?g:y);let c=1-t.flip;t.lid.visible=c>.04,t.lid.rotation.x=-(1-c)*(Math.PI*.55),t.lid.rotation.y=(1-c)*.24,t.lid.scale.set(1,Math.max(.05,c),1),t.lid.position.set(0,(1-c)*32,11+(1-c)*18),t.holder.rotation.z=r.spin;let u=t.flip>.15;if(t.holder.visible=t.foodShadow.visible=u,u){let a=(.72+.42*t.flip)*(n?1.1+Math.sin(l*10)*.05:1);t.holder.scale.setScalar(a),t.holder.position.z=16+(n?4+Math.abs(Math.sin(l*7))*4:0);let o=r.map[e];t.meshes.forEach((t,n)=>{t.visible=n===o,t.visible&&(t.rotation.y=-.24+Math.sin(l*2.8+e*.7)*.24,t.rotation.z=i?Math.sin(l*38)*.22:0,t.position.y=Math.sin(l*3.4+e)*2)})}}m.rotation.z=r.spin+Math.sin(l*4)*.15,m.scale.setScalar(r.rotating?1.24+Math.sin(l*16)*.1:1),Q(t,e,i)}}(),gh(e,t)}var eg=`#fff8e7`,tg=`#162544`,ng=`#ffc618`,rg=`#e89b0a`,ig=`#eb3326`,ag=`#2678d6`,og=`#154d96`,sg;function cg(e,t){sg??=function(){let e=pf();e.background=ff([[0,`#1fa5ef`],[.55,`#68dcff`],[1,`#dff9ff`]]);let t=new U(49,390/676,5,1800);t.position.set(0,26,336),t.lookAt(0,6,-120);let n=function(){let e=new f,t=new $,n=cr(311);t.box(`#16a4de`,0,26,-475,1300,76,40);for(let e=0;e<48;e++)t.box(`#92f5ff`,(n()-.5)*960,12+n()*44,-452,18+n()*34,2.2,2);t.box(`#5cb868`,0,68,-520,1300,34,30);for(let e=-11;e<=11;e++){let r=e*42,i=18+Math.floor(n()*24);t.box([`#ffe6ad`,`#ffc37a`,`#ff8e6b`,`#8ce0d2`][e&3],r,64+i/2,-502,32,i,20),t.box(`#de4a30`,r,65+i,-502,36,6,22)}t.box(`#fff4d8`,-86,84,-508,58,28,24),t.oval(`#7ea0ba`,-86,102,-508,26,18,22),t.drum(`#ffe066`,-86,123,-508,1,2.2,8,8);for(let e of[-36,36])t.drum(`#fff4d8`,-86+e,106,-508,2.8,3.8,62,10),t.drum(`#5b7c96`,-86+e,142,-508,.8,4,12,10);t.oval(`#e0caa0`,78,48,-440,30,5,16),t.box(`#fff6de`,78,58,-440,28,16,14),t.box(`#de4a30`,78,67,-440,31,4,16),t.drum(`#fff6de`,78,80,-440,7.5,8.5,28,12),t.drum(`#4e6e88`,78,99,-440,1,9.5,12,12),t.drum(`#ffcf24`,78,107,-440,.8,1.6,6,8);for(let e of[-185,185])t.box(`#eef5f9`,e,108,-532,9,98,8),t.box(eg,e,138,-532,18,4,8);t.box(`#e2eff5`,0,74,-532,460,5,6),t.stroke(eg,1.8,[-185,152,-532],[-92,102,-532],[0,86,-532],[92,102,-532],[185,152,-532]);for(let e=-3;e<=3;e++){let n=e*145+30,r=152+Math.sin(e*2.4)*18;t.oval(eg,n,r,-540,48,13,12),t.oval(eg,n-18,r+9,-540,22,16,12),t.oval(eg,n+14,r+11,-540,26,18,12)}e.add(t.mesh());let r=new $;r.box(eg,0,5,0,44,10,11),r.box(tg,0,1.5,0,46,3.5,12),r.box(`#ff9d2e`,0,10,0,48,2,12),r.drum(`#ffcb1c`,-4,15,0,3,3.5,8,10),r.drum(tg,-4,19.5,0,3.4,3.4,2.5,10);let i=r.mesh();return i.position.set(-70,48,-432),e.add(i),{group:e,boat:i}}(),{cabin:r,straps:a,charm:o,blinkers:s,passingTrees:c}=function(){let e=new f,t=new $;t.box(`#35455e`,0,-108,-20,280,10,420);for(let e=-190;e<=140;e+=26)t.box(`#4e6485`,0,-102.5,e,118,1.5,8);t.box(ng,0,152,-30,310,18,430),t.box(rg,0,142,-30,290,6,430);for(let e of[-1,1]){t.box(ng,e*144,-44,-30,18,136,420),t.box(ng,e*136,126,-30,24,36,420);for(let n of[-195,-95,10,115])t.box(ng,e*142,46,n,16,158,16),t.box(tg,e*136,46,n,4,150,18);t.box(`#dce8f5`,e*74,130,-25,5,5,360);for(let n of[-130,-52,26,104])t.box(og,e*98,-74,n,72,22,54),t.box(ag,e*96,-58,n,70,18,52),t.box(og,e*102,-16,n-20,66,76,14),t.box(ag,e*98,-14,n-14,62,70,12),t.oval(`#439cf2`,e*98,22,n-14,28,10,8),t.box(ng,e*62,-46,n+14,8,42,12)}t.box(ng,0,-44,-206,300,136,24),t.box(`#22334f`,0,18,-198,272,18,26),t.box(ng,0,136,-206,300,38,24),t.box(tg,0,26,-203,276,6,8),t.box(tg,0,118,-203,276,6,8);for(let e of[-1,1])t.box(tg,e*134,72,-203,8,98,8);t.box(`#1d6ca8`,0,112,-207,262,12,2),e.add(t.mesh());let n=[];for(let t of[-1,1])for(let r of[-115,-35,45]){let i=new f;i.position.set(t*74,130,r);let a=new $;a.box(tg,0,-14,0,5,28,4);let o=new rt(13,3.2,8,18);a.part(o,ng,0,-36,0),a.box(rg,0,-48,0,16,4,5),i.add(a.mesh()),e.add(i),n.push(i)}let r=new f;r.position.set(0,118,-186);let i=new $;i.box(tg,0,-10,0,2,20,2),i.oval(`#2680eb`,0,-24,0,8.5,8.5,4),i.oval(`#ffffff`,0,-24,2.2,5.2,5.2,2.6),i.oval(`#5ce1ff`,0,-24,3.6,3.2,3.2,1.8),i.oval(tg,0,-24,4.6,1.6,1.6,1.2),r.add(i.mesh()),e.add(r);let a=[-1,1].map(t=>{let n=new F({color:`#ffae14`,transparent:!0,opacity:.22}),r=new I(new z(26,10),n);return r.position.set(t*96,18,-184),e.add(r),{s:t,mat:n}}),o=[];for(let t=0;t<6;t++){let n=t%2?1:-1,r=new $;r.drum(`#6b4128`,0,22,0,5,6,44,8),r.oval(`#2aa85a`,0,58,0,26,26,26),r.oval(`#6bd649`,-6,68,6,16,14,16);let i=r.mesh();e.add(i),o.push({mesh:i,side:n,idx:Math.floor(t/2)})}return{cabin:e,straps:n,charm:r,blinkers:a,passingTrees:o}}(),{pivot:l,glasses:u}=function(){let e=new f,t=new $;t.box(`#8fa6ba`,0,-5,0,206,8,86),t.box(`#dce8f2`,0,0,0,200,4,80),t.box(`#ffffff`,0,2.2,-22,190,1.5,10),t.box(`#c0d2e2`,0,4,-42,206,8,5),t.box(`#c0d2e2`,0,4,42,206,8,5);for(let e of[-1,1])t.box(`#c0d2e2`,e*102,4,0,6,8,86);let n=t.mesh();e.add(n);let r=new $;for(let e of[-1,1]){r.oval(`#ff9a1c`,e*68,-11,44,18,16,15),r.oval(`#ffd3a8`,e*68,-12,54,10,8,6),r.oval(`#ff8878`,e*68,-15,57,6.2,4.4,3);for(let t of[-7,0,7])r.oval(`#ff9c8a`,e*68+t,-5-Math.abs(t)*.12,56,3.4,4.2,3);r.drum(`#f02929`,e*72,-28,48,13,14,14,14,-e*.25),r.hoop(eg,e*70,-21,47,13.5,1.6)}return e.add(r.mesh(1.1)),{pivot:e,glasses:[-1,1].map(t=>{let n=function(){let e=new f,t=new $;t.drum(eg,0,2,0,28,20,4.5,24),t.drum(ig,0,4.5,0,22,18,1.2,24),t.drum(eg,0,5.2,0,14,14,.9,24),e.add(t.mesh(.85));let n=[new M(.1,4.8),new M(13.5,5.5),new M(17.5,16),new M(15.2,28),new M(11.8,39),new M(13.8,51),new M(16.8,61),new M(16.2,62)],r=new i(n,28),a=new B({color:`#ffffff`,transparent:!0,opacity:.36,shininess:120,specular:`#ffffff`,depthWrite:!1}),o=new I(r,a);o.renderOrder=3,e.add(o);let s=new $;s.hoop(`#ffffff`,0,61.5,0,16.5,1.25),s.stroke(`#ffffff`,1.35,[-11.5,53,11.5],[-8.8,37,10.6],[-11.8,19,12.2]),s.drum(`#d5e8f2`,0,6.2,0,13.8,13,3.2,24),e.add(s.mesh());let c=new f;c.position.set(0,8,0);let l=[new M(.1,0),new M(12.2,.5),new M(15.6,11),new M(13.4,22),new M(10.6,33),new M(12.4,44),new M(14.1,49),new M(.1,49)],u=new B({color:`#8f1907`,emissive:`#3b0902`,emissiveIntensity:.42,specular:`#ff9642`,shininess:78}),d=new I(new i(l,24),u);c.add(d);let p=new I(new hn(13.4,13.4,2.4,24),new B({color:`#ff7b14`,emissive:`#8c2804`,emissiveIntensity:.45,shininess:85}));p.position.y=48.2,c.add(p),e.add(c);let m=new $;for(let e of[-1,1])m.oval(eg,e*5.2,28,15.8,2.1,3.1,1.2);m.stroke(eg,1.2,[-4.2,21.5,16],[0,18.8,16.6],[4.2,21.5,16]);let h=m.mesh();h.renderOrder=4;let g=new $;for(let e of[-1,1])g.oval(eg,e*5.2,28,15.8,2.3,3.2,1.2);g.stroke(eg,1.2,[-4.2,19.2,16],[0,22.2,16.6],[4.2,19.2,16]);let _=g.mesh();_.visible=!1,_.renderOrder=4,e.add(h,_);let v=new F({color:`#ffffff`,transparent:!0,opacity:.42}),y=[0,1,2].map(()=>{let t=new I(new mn(4.2,10,8),v);return e.add(t),t}),b=new B({color:`#c4320c`,specular:`#ffa540`,shininess:80}),x=[0,1,2].map(()=>{let t=new I(new mn(3.2,8,6),b);return t.visible=!1,e.add(t),t});return{root:e,update(t,n,r,i,a){let o=Math.max(.03,t);c.visible=t>.01,c.scale.set(1,o,1),c.rotation.z=q(-n*.16,-.38,.38),e.rotation.z=a>0?Math.sin(r*28+i*4)*a*.16:0,h.visible=t>.55&&a<.45,_.visible=!h.visible,y.forEach((e,n)=>{let a=(r*.72+n/3+i)%1;e.visible=t>.15,e.position.set(Math.sin(r*2.8+n*2+i)*5,65+a*32,0);let o=Math.sin(a*Math.PI)*(.65+a*.65);e.scale.setScalar(Math.max(.01,o))}),x.forEach((e,o)=>{if(e.visible=t>.02&&a>.25,!e.visible)return;let s=(r*3.1+o/3+i)%1,c=n>=0?-1:1;e.position.set(c*(14+s*22),58+Math.sin(s*Math.PI)*16-s*s*28,4),e.scale.setScalar(Math.max(.1,1-s*.7))})}}}();return n.root.position.set(t*38,2,0),e.add(n.root),{d:t,...n}})}}();l.position.set(0,-14,52),l.scale.setScalar(.6),e.add(n.group,r,l);let d=new I(new z(520,260),new F({color:`#102845`}));return d.position.set(0,-206,95),e.add(d),(r,i)=>{let d=Z.matches,f=d?0:i.time,p=d?0:Math.sin(f*16)*1.1;t.position.y=26+p,t.rotation.z=-i.force*.042,n.group.position.x=-i.force*26+Math.sin(f*.35)*32,n.boat.position.x=-110+f*16%230,n.boat.position.y=48+Math.sin(f*3.2)*1.1,c.forEach(({mesh:e,side:t,idx:n})=>{let r=(f*320+n*165)%495-260;e.position.set(t*198,-14,r)});let m=Math.sin(f*22)>0?1:.3;s.forEach(({s:e,mat:t})=>{t.opacity=i.warn>0&&e<0||i.warn<0&&e>0?m:.14}),a.forEach((e,t)=>{e.rotation.z=q(-i.force*.38+Math.sin(f*4.5+t*.9)*.05,-.58,.58)}),o.rotation.z=q(-i.force*.45+Math.sin(f*5.2)*.08,-.65,.65),l.rotation.z=-(.21*i.tilt+.065*i.force),l.position.y=-14+p*.55;let h=q((Math.abs(i.pos+.2*i.v)-.56)/.35,0,1);u.forEach((e,t)=>{e.root.position.x=e.d*40+i.pos*44,e.update(i.fill,i.v,f,t*.5,h)}),Q(r,e,t)}}(),sg(e,t)}var lg=`#fff8e7`,ug=`#162544`,dg=`#ffdc29`,fg=`#ff4035`,pg=`#ff582e`,mg=56,hg=180,gg=-860,_g=1.72,e_=[-136,-114,-104,104,114,136],t_=e_.length-1,n_=new d,r_=new U(41,390/676,10,2200);r_.position.set(0,415,455),r_.lookAt(0,0,-108),r_.updateMatrixWorld();function i_(e,t,n=16){let r=n_.set(e-195,n,-t*_g).project(r_);return{x:195*(1+r.x),y:338*(1-r.y)}}var a_;function o_(e,t){a_??=function(){let e=pf();e.background=ff([[0,`#22a8f0`],[.55,`#7ee0ff`],[1,`#e8fbff`]]),e.fog=new pt(`#a6e4ff`,660,1320);let t=new I(new z(2200,1800),new tt({color:`#78be4b`}));t.rotation.x=-Math.PI/2,t.position.set(0,-.5,-340),e.add(t);let n=new I(new z(42,1800),new tt({color:`#ffe5ad`}));n.rotation.x=-Math.PI/2,n.position.set(222,-.35,-340),e.add(n);let r=new I(new z(900,1800),new tt({color:`#1bb2e8`}));r.rotation.x=-Math.PI/2,r.position.set(685,-.25,-340),e.add(r);let i=[0,1,2].map(t=>{let n=new $;n.oval(lg,0,3,0,9,4,22),n.box(fg,0,5,0,10,2,24),n.drum(ug,0,18,0,.8,1,28,6),n.box(lg,0,20,-6,1.5,22,14);let r=n.mesh();return e.add(r),{boat:r,offset:295+t*38,idx:t}}),a=function(){let e=mg*t_,t=new Float32Array(e*6*3),n=new Float32Array(e*6*3),r=new Float32Array(e*6*3);for(let e=0;e<r.length;e+=3)r[e+1]=1;let i=new H;i.setAttribute(`position`,new me(t,3)),i.setAttribute(`color`,new me(n,3)),i.setAttribute(`normal`,new me(r,3));let a=new tt({vertexColors:!0}),o=new I(i,a);o.frustumCulled=!1;let s=new V(`#f6cd8d`),c=new V(`#516070`),l=new V(`#59697a`),u=new V(`#ee382c`),d=new V(`#fff8e6`);return{mesh:o,update:function(e,r){let a=0,o=0;for(let i=0;i<mg;i++){let f=hg+-1040*i/mg,p=hg+-1040*(i+1)/mg,m=e-f/_g,h=e-p/_g,g=r(m)-195,_=r(h)-195,v=Math.floor(m/26)&1;for(let e=0;e<t_;e++){let r=g+e_[e],i=g+e_[e+1],m=_+e_[e],h=_+e_[e+1],y=e===2?.4:e===1||e===3?1.4:.8;t[a++]=r,t[a++]=y,t[a++]=f,t[a++]=i,t[a++]=y,t[a++]=f,t[a++]=h,t[a++]=y,t[a++]=p,t[a++]=r,t[a++]=y,t[a++]=f,t[a++]=h,t[a++]=y,t[a++]=p,t[a++]=m,t[a++]=y,t[a++]=p;let b=e===0||e===4?s:e===1||e===3?v?u:d:v?c:l;for(let e=0;e<6;e++)n[o++]=b.r,n[o++]=b.g,n[o++]=b.b}}i.attributes.position.needsUpdate=!0,i.attributes.color.needsUpdate=!0}}}();e.add(a.mesh);let o=new F({color:`#eef2d8`}),s=new z(6,26),c=Array.from({length:24},()=>{let t=new I(s,o);return t.rotation.x=-Math.PI/2,t.position.y=1.1,e.add(t),t}),l=cr(707),u=Array.from({length:24},(t,n)=>{let r=n%2?1:-1,i=r<0&&n%4==0?function(e){let t=new $,n=[`#ffe3a6`,`#ff9b72`,`#7de0d4`,`#ffd06b`],r=n[e%n.length];t.box(r,0,28,0,52,56,46),t.box(`#dc452a`,0,60,0,58,10,52),t.box(`#f25c38`,0,68,0,44,8,40);for(let e=0;e<5;e++)t.box(e%2?lg:fg,-20+e*10,20,26,10,4,14);for(let e of[-12,12])t.box(ug,e,40,23.5,11,13,2),t.box(lg,e,33,24.5,13,2.5,4);return t.mesh()}(n):function(e){let t=new $;return t.drum(`#73452c`,0,14,0,4.5,6.5,28,8),e%2==0?(t.oval(`#1b8f5c`,0,38,0,24,22,24),t.oval(`#46be56`,-8,46,6,15,14,15),t.oval(`#9de648`,-6,54,8,9,7,9)):(t.drum(`#73452c`,0,28,0,3.8,5.5,56,8),t.oval(`#1d8753`,0,60,0,29,13,29),t.oval(`#4ac25a`,6,67,4,20,9,20)),t.mesh()}(n),a=r*(r<0&&n%4==0?184:160+l()*44);return e.add(i),{tree:i,offset:a,idx:Math.floor(n/2)}}),d=Array.from({length:4},()=>{let t=function(){let e=new f,t=new $;t.box(ug,0,14,0,100,24,12),t.box(pg,0,14,0,96,20,14);for(let e=-3;e<=3;e+=2)t.box(lg,e*13,14,.5,9,20,14.6);for(let e of[-1,1])t.box(`#35455c`,e*36,3,0,10,6,22),t.oval(dg,e*38,27,0,5,5,5);return e.add(t.mesh()),e}(),n=function(){let e=new $;for(let t of[-12,6])e.box(dg,-8,1.5,t,18,1.6,6,.58),e.box(dg,8,1.5,t,18,1.6,6,-.58);return e.mesh()}();return t.visible=n.visible=!1,e.add(t,n),{b:t,pad:n}}),p=function(){let e=new f,t=new $;for(let e=-5;e<=5;e++)t.box(e%2?ug:dg,e*19,3.2,0,19,6.4,18);for(let e of[-1,1])t.drum(ug,e*116,16,0,3,3.5,32,8),t.oval(dg,e*116,35,0,11,11,4),t.oval(fg,e*116,35,2.2,7.5,7.5,2.5);return e.add(t.mesh()),e}();p.visible=!1,e.add(p);let m=function(){let e=new f,t=new $;for(let e=-7;e<=7;e++)t.box(e%2?ug:lg,e*14,1.3,0,14,1.2,14),t.box(e%2?lg:ug,e*14,1.3,14,14,1.2,14);for(let e of[-1,1])t.drum(`#1b86bf`,e*124,54,0,6,7,108,10),t.box(dg,e*124,106,0,18,12,18);t.box(`#1672ab`,0,106,0,264,18,14),t.box(dg,0,116,0,268,5,16);for(let e=-5;e<=5;e++)t.oval(e%2?fg:dg,e*22,93,6,7,9,3);return e.add(t.mesh()),e}();m.visible=!1,e.add(m);let h=mf(),g=[0,1].map(t=>{let n=function(e){let t=new f,n=new f,r=e?`#3ec8ff`:`#ffc618`,i=e?`#1c96db`:`#e09a08`,a=new $;a.box(ug,0,8,0,56,8,94),a.box(i,0,18,0,54,16,90),a.box(r,0,31,4,52,22,82),a.box(r,0,22,-42,50,14,12),a.box(r,0,44,-22,48,5,28),a.box(r,0,44,30,48,5,26);for(let e of[-1,1])a.box(r,e*21,44,4,7,5,28);a.box(e?`#175482`:`#ffdf38`,0,50,-24,34,9,9),a.box(lg,0,50,-28.6,28,5,1),a.box(ug,0,50,44.5,22,6,1),a.box(lg,0,50,45.2,18,4,1),a.box(`#163d66`,0,34,-37.2,44,14,2),a.box(`#66c8f5`,-9,36,-38.4,14,9,1),a.box(`#163d66`,0,34,45.2,42,13,2);for(let e of[-1,1]){a.box(`#1a4673`,e*26.3,34,6,1.5,12,62),a.box(r,e*29,27,-26,6,7,4);for(let t=0;t<8;t++)a.box(t%2?ug:lg,e*27.3,21,-30+t*9,1,4.5,4.5);a.oval(lg,e*17,17,-48.2,6.2,5.2,2),a.oval(`#fff9aa`,e*17,17,-49.2,4.2,3.4,1.5)}n.add(a.mesh(.7));let o=new B({color:`#c9231a`,emissive:`#ff261b`,emissiveIntensity:.25,shininess:60}),s=new f;for(let e of[-1,1]){let t=new I(new z(12,6.5),o);t.position.set(e*17,18,45.8),s.add(t)}n.add(s);let c=[];for(let e of[-1,1])for(let n of[-27,27]){let r=new f;r.position.set(e*27,10,n);let i=new $;i.drum(ug,0,0,0,10.5,10.5,8,14,Math.PI/2),i.drum(lg,e*3.5,0,0,5.5,5.5,2,10,Math.PI/2),i.box(ug,e*4.5,0,0,1,9,2),r.add(i.mesh(.75)),t.add(r),c.push(r)}let l=(e?[2,3]:[0,1]).map(e=>{let t=em(e,-.18);return t.body.scale.setScalar(.54),n.add(t.body),{id:e,...t}}),u=new F({color:`#eef7ff`,transparent:!0,opacity:.55}),d=[0,1,2].map(()=>{let e=new I(new mn(5.5,8,6),u);return t.add(e),e}),p=new F({color:`#ffae14`,transparent:!0,opacity:.9}),m=new I(new mn(10,8,6),p);return m.scale.set(1.1,.7,2.2),m.position.set(0,12,56),m.visible=!1,t.add(m),t.add(n),{root:t,body:n,wheels:c,brakeMat:o,drivers:l,puffs:d,flame:m}}(t),r=new I(new z(74,114),h);return r.rotation.x=-Math.PI/2,r.position.y=1.2,e.add(n.root,r),{...n,sh:r,prevX:t?234:157}});return(t,n)=>{let r=Z.matches,o=r?0:n.time,s=n.us.d,l=r?41:41+q(n.boost*5.2,0,5.2);Math.abs(r_.fov-l)>.05&&(r_.fov+=(l-r_.fov)*.2,r_.updateProjectionMatrix());let f=(n.road(s+75)-195)*.14;r_.position.set(f*.45,415,455),r_.lookAt(f,0,-108),r_.updateMatrixWorld(),a.update(s,n.road);let h=Math.floor((s-100)/34)*34;c.forEach((e,t)=>{let r=h+t*34,i=-(r-s)*_g;e.visible=i>gg&&i<hg,e.visible&&e.position.set(n.road(r)-195,1.1,i)});let _=Math.floor((s-90)/72);u.forEach(({tree:e,offset:t,idx:r})=>{let i=(_+r)*72,a=-(i-s)*_g;e.visible=a>gg&&a<hg,e.visible&&e.position.set(n.road(i)-195+t,0,a)});let v=Math.floor((s-100)/260);i.forEach(({boat:e,offset:t,idx:n})=>{let r=-((v+n)*260-s)*_g;e.visible=r>gg&&r<hg,e.visible&&(e.position.set(t,1.5+Math.sin(o*2.8+n)*1.4,r),e.rotation.z=Math.sin(o*2.2+n)*.08)});let y=0;for(let e of n.route){let t=e.d-s;if(t<-80||t>490||y>=d.length)continue;let r=-t*_g,i=n.road(e.d)-195,{b:a,pad:c}=d[y++];a.visible=c.visible=!0,a.position.set(i+e.dir*52,0,r),c.position.set(i-e.dir*51,0,r),c.scale.setScalar(1+Math.sin(o*8+y)*.08)}for(;y<d.length;)d[y].b.visible=d[y].pad.visible=!1,y++;let b=n.crossings.find(e=>e>s-40&&e<s+490);p.visible=b!==void 0,b!==void 0&&p.position.set(n.road(b)-195,0,-(b-s)*_g);let x=(n.us.crossed+1)*n.leg,S=x-s;m.visible=S>-60&&S<490,m.visible&&m.position.set(n.road(x)-195,0,-S*_g);let C=[[n.us,0],[n.other,1]];for(let[e,t]of C){let i=g[t],a=e.d-s,c=-a*_g,l=t===0||a>-110&&a<490;if(i.root.visible=i.sh.visible=l,!l)continue;let u=e.x-195,d=q((e.x-i.prevX)*.25,-1,1);i.prevX=e.x;let f=e.flash>0?Math.sin(o*42)*.2:0,p=e.v>4&&!r?Math.sin(o*28+t*2)*.9:0;i.root.position.set(u,p,c),i.body.rotation.set(t===0&&n.braking?-.07:q(e.v/1600,0,.06),-d*.14+f,d*.14+f),i.sh.position.set(u+3,1.2,c+3);let m=t===0&&n.braking||e.flash>0;i.brakeMat.emissiveIntensity=m?1.8:.2;let h=-e.d*.14;i.wheels.forEach(e=>{e.rotation.x=h});let _=t===0?+!n.steering:e.crossed===1?3:2;if(i.drivers.forEach(t=>{t.body.visible=t.id===_,t.body.visible&&(t.body.position.set(0,29,2),t.body.scale.setScalar(.56),t.pose(o,e.v/120,q(-d,-1,1),0,0,e.flash>0?.8:0,0))}),i.flame.visible=!r&&t===0&&n.boost>.05,i.flame.visible){let e=.85+Math.sin(o*44)*.25;i.flame.scale.set(e,e*.7,1.8+n.boost*1.4)}i.puffs.forEach((n,i)=>{let a=(o*2.4+i/3+t*.4)%1;n.visible=!r&&e.v>24,n.position.set(16+Math.sin(o*8+i)*3,5+a*8,50+a*38);let s=Math.sin(a*Math.PI)*(.6+a*1.1);n.scale.setScalar(Math.max(.01,s))})}Q(t,e,r_)}}(),a_(e,t)}var s_=`#fff7e0`,c_=`#152442`,l_=`#ffdc29`,u_=`#ee382b`,d_=`#2d3748`,f_=`#b84b2c`,p_=`#6b2d18`;function m_(){let e=new $;e.oval(f_,0,0,0,21,9,14);for(let t of[-9,0,9])e.box(p_,t,8.2,0,3,2,20),e.box(p_,t,-8.2,0,3,2,20);return e.mesh(.95)}var h_;function g_(e,t){h_??=function(){let e=pf();e.background=ff([[0,`#1e1638`],[.52,`#4a2545`],[1,`#b54c38`]]);let t=new U(44,390/676,10,1800);t.position.set(0,185,325),t.lookAt(0,18,-22),e.add(function(){let e=new f,t=new $,n=cr(418);t.box(`#3e202b`,0,12,-210,620,420,30);for(let e=0;e<5;e++)for(let n=-6;n<=6;n++)t.box((e+n)%2?`#296b8c`:`#3a8ba8`,n*42,16+e*34,-194,38,30,4),t.box(`#ffe7a8`,n*42,16+e*34,-191,10,10,2);for(let e of[-152,152])t.drum(`#e3972d`,e,102,-182,22,22,4,16,Math.PI/2),t.box(`#8f4522`,e,132,-182,5,32,4);for(let e=-4;e<=4;e++)t.oval(`#fff4ad`,e*44,146-Math.abs(e)*2,-150,6,6,6);for(let e=-5;e<=5;e++)t.box(e%2?u_:s_,e*44,174,-135,44,34,48),t.oval(e%2?u_:s_,e*44,156,-110,22,11,10);t.box(`#7a3b26`,0,-84,-10,460,120,230),t.box(`#c7733e`,0,-22,-10,472,12,238),t.box(`#8d9eb0`,0,-2,-18,252,44,134),t.box(`#cfdbe6`,0,20,-18,260,6,142),t.box(`#5e190c`,0,19,-18,234,4,118);for(let e=0;e<42;e++){let r=(n()-.5)*212,i=-18+(n()-.5)*98;t.oval(e%3==0?`#ff991a`:e%3==1?`#ff4414`:`#ffcf24`,r,21.5,i,8+n()*6,3.2,7+n()*5)}for(let e=-112;e<=112;e+=16)t.box(d_,e,24.5,-18,3.2,3,120);return t.drum(s_,152,-10,18,44,34,7,24),t.drum(`#d9e8f2`,152,-6,18,34,30,1.5,24),t.drum(`#d44d2c`,-154,-4,16,28,20,18,18),t.oval(`#3cb848`,-154,6,16,22,8,22),t.oval(`#fff2d4`,-148,11,20,8,4,8),t.oval(`#ee382b`,-160,11,14,7,5,7),e.add(t.mesh()),e}());let n=em(2,-.15);n.body.position.set(0,14,-124),n.body.scale.setScalar(1.25),e.add(n.body);let r=new $;r.drum(s_,0,62,0,18,16,14,16),r.oval(s_,-8,72,0,12,10,12),r.oval(s_,8,72,0,12,10,12),r.oval(s_,0,75,0,13,11,13),n.body.add(r.mesh(.8));let i=function(){let e=new f,t=new $;t.drum(`#8f4522`,0,42,0,5,6,48,12),t.box(`#d8e6f2`,0,6,0,6,36,3),t.box(`#eef6fc`,0,-18,4,34,28,2.5);for(let e of[-9,0,9])t.box(c_,e,-18,5.5,3,18,1);return e.add(t.mesh(.8)),e}();i.position.set(52,68,-68),e.add(i);let a=em(0,-.1);a.body.position.set(-116,-14,72),a.body.rotation.y=.58,a.body.scale.setScalar(.84),e.add(a.body);let o=[-52,0,52].map(t=>{let n=m_();return n.position.set(t,32,-16),e.add(n),{baseX:t,mesh:n}}),s=Array.from({length:8},(t,n)=>{let r=m_();return r.position.set(152+(n%2*14-7),0+Math.floor(n/2)*11,18+(n%3-1)*7),r.scale.setScalar(.74),r.visible=!1,e.add(r),r}),c=new F({color:`#fff3db`,transparent:!0,opacity:.42}),l=Array.from({length:6},()=>{let t=new I(new mn(7,8,6),c);return e.add(t),t}),u=new mn(2.8,6,5),d=[`#ffdd33`,`#ff7b14`,`#fff5a6`].map(e=>new F({color:e})),p=Array.from({length:10},(t,n)=>{let r=new I(u,d[n%d.length]);return e.add(r),{mesh:r,ang:n*Math.PI*2/10+n%2*.25,dist:42+n%3*28,peak:46+n%4*18}}),m=new B({color:l_,emissive:`#ff8c00`,emissiveIntensity:.6,transparent:!0,opacity:.75}),h=new I(new nr(34,42,36),m);return h.rotation.x=-Math.PI/2,h.position.set(0,26.5,-16),e.add(h),(r,c)=>{let u=Z.matches,d=u?0:c.time,f=c.silent?.08:Math.max(0,Math.sin(c.beatPhase*Math.PI*2));n.pose(d,f*.4,Math.sin(d*2)*.08,c.silent?.25:0,0,c.judge===`miss`&&c.judgeAge<.35?.6:0,f*.35);let g=c.silent?0:Math.max(0,Math.cos(c.beatPhase*Math.PI*2))**4;i.position.set(54,72-g*26,-62+g*22),i.rotation.set(.35+g*.65,0,-.25-g*.25);let _=q(1.35-c.beatPhase*.5,.75,1.35);h.scale.setScalar(_),m.color.set(c.kind===`double`?`#58f0ff`:c.silent?`#ff725c`:l_),o.forEach(({baseX:e,mesh:t},n)=>{let r=c.flipAnim,i=Math.sin(r*Math.PI);t.position.set(e+(c.kind===`double`&&r>0?r*34:0),32+i*(58+(n===1?14:0))+Math.sin(d*22+n*2)*.8,-16),t.rotation.set(r*Math.PI*2,d*.6+n,i*.25*(n-1))}),s.forEach((e,t)=>{e.visible=t<c.plateCount});let v=Math.sin(q(c.catSteal,0,1)*Math.PI);a.body.position.set(-116+v*94,-14+Math.sin(d*3.2)*3+v*36,72-v*62),a.pose(d,v>.05?.9:.15,.3,0,v,0,v*.8),l.forEach((e,t)=>{let n=(d*.75+t/6)%1;e.visible=!u,e.position.set(-68+t%3*68+Math.sin(d*3+t)*10,32+n*64,-18+Math.cos(d*2+t)*8),e.scale.setScalar(Math.max(.01,Math.sin(n*Math.PI)*(.6+n*.9)))}),p.forEach((e,t)=>{if(u)e.mesh.visible=!1;else if(c.flipAnim>.02){let t=c.flipAnim;e.mesh.visible=!0,e.mesh.position.set(Math.cos(e.ang)*e.dist*t,28+Math.sin(t*Math.PI)*e.peak,-16+Math.sin(e.ang)*e.dist*.45*t),e.mesh.scale.setScalar(Math.max(.05,1.25-t*.95))}else{let n=(d*1.1+t*.13)%1;e.mesh.visible=!0,e.mesh.position.set(-88+t*39%176+Math.sin(d*4+t)*6,24+n*34,-44+t*29%58),e.mesh.scale.setScalar(Math.max(.05,Math.sin(n*Math.PI)*.65))}}),Q(r,e,t)}}(),h_(e,t)}var __=`#fff7df`,e1=`#ffdc29`,t1=`#ee3228`,n1=`#a85a2e`,r1=`#d68245`,i1;function a1(e,t){i1??=function(){let e=pf();e.background=ff([[0,`#2a8ee0`],[.5,`#7ad8ff`],[1,`#ffe6b8`]]);let t=new U(43,390/676,10,1800);t.position.set(0,210,505),t.lookAt(0,10,-8),e.add(function(){let e=new $;e.box(`#612f1d`,0,-68,0,480,120,220),e.box(`#b56436`,0,-6,0,492,12,232),e.box(`#e39c5d`,0,1,110,492,4,14);for(let t=-5;t<=5;t++)e.box(t%2?`#e03b2f`:`#ffcf33`,t*44,178,-120,44,34,48),e.oval(t%2?`#e03b2f`:`#ffcf33`,t*44,160,-96,22,10,10);for(let[t,n,r]of[[-138,`#a62638`,`#ffcf40`],[0,`#1e5b8c`,`#f5a623`],[138,`#287a56`,`#ff6448`]])e.box(n,t,72,-162,116,152,8),e.box(r,t,72,-157,84,112,4),e.box(__,t,72,-154,48,66,3);return e.drum(`#e8a620`,-154,24,-76,14,12,34,14),e.drum(`#ffcf38`,-154,44,-76,7,13,12,14),e.box(`#7a3e20`,152,12,-76,30,16,26),e.drum(`#f0b624`,152,34,-76,18,5,22,14,-.45),e.mesh()}());let n=[-82,0,82].map(t=>{let n=function(){let e=new f,t=new $;t.box(n1,0,26,0,70,48,68),t.box(r1,0,26,35.2,54,34,2);for(let e of[-1,1])t.box(e1,e*34.5,26,34.5,6,48,5),t.box(e1,e*34.5,26,-34.5,6,48,5);t.box(e1,0,26,37,15,15,3),e.add(t.mesh(.8));let n=new f;n.position.set(0,51,-34);let r=new $;r.box(r1,0,6,34,74,11,72),r.box(e1,0,12.2,34,20,3,74),n.add(r.mesh(.75)),e.add(n);let i=new $;i.part(function(){let e=new _e;for(let t=0;t<10;t++){let n=t*Math.PI/5,r=t%2?9:19,i=Math.sin(n)*r,a=Math.cos(n)*r;t===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath();let t=new k(e,{depth:8,bevelEnabled:!0,bevelSize:1.4,bevelThickness:1.4,bevelSegments:2});return t.translate(0,0,-4),t}(),e1,0,0,0);let a=i.mesh(.85);a.position.set(0,32,0),a.visible=!1,e.add(a);let o=new f,s=new $;for(let e=0;e<4;e++)s.hoop(`#cdd8e3`,0,-28+e*9,0,9,2.2);return s.oval(t1,0,12,4,22,20,24),s.oval(`#ff7866`,-7,19,14,7,5,5),s.oval(t1,18,6,8,9,10,10),s.drum(__,0,-6,0,15,15,11,16),o.add(s.mesh(.95)),o.position.set(0,30,0),o.visible=!1,e.add(o),{root:e,lid:n,star:a,glove:o,openAmt:0}}();return n.root.position.set(t,2,16),n.root.scale.setScalar(.8),e.add(n.root),n}),r=em(0,-.15);return r.body.position.set(0,-34,126),r.body.scale.setScalar(.82),e.add(r.body),(i,a)=>{let o=Z.matches,s=o?0:a.time;n.forEach((e,t)=>{let n=a.states[t],r=n===`closed`?0:1;e.openAmt=o?r:q(e.openAmt+(r-e.openAmt)*.25,0,1);let i=n===`closed`&&!o?Math.sin(s*4.5+t*2.1)*.045:0;if(e.root.rotation.z=i,e.root.position.y=2+(n===`closed`&&!o?Math.abs(Math.sin(s*3+t))*2.5:0),e.lid.rotation.x=-e.openAmt*2.05,e.star.visible=n===`star`&&e.openAmt>.2,e.star.visible&&(e.star.position.y=32+e.openAmt*48+Math.sin(s*6+t)*4,e.star.rotation.y=s*3.6+t,e.star.scale.setScalar(.6+e.openAmt*.55)),e.glove.visible=n===`glove`&&e.openAmt>.15,e.glove.visible){let t=Math.sin(Math.min(1,e.openAmt*1.2)*Math.PI*.65);e.glove.position.set(0,30+t*64,t*42),e.glove.rotation.x=t*.55,e.glove.scale.setScalar(.55+t*.62)}});let c=q(a.tumble,0,1),l=q(a.cheer,0,1);r.body.position.set(0,-34+Math.sin(c*Math.PI)*54+Math.sin(l*Math.PI)*28,126+Math.sin(c*Math.PI)*40),r.pose(s,l>0?.5:.15,Math.sin(s*2.4)*.15,0,0,c,Math.max(l,c)),c>.02&&(r.body.rotation.x=-c*Math.PI*2),Q(i,e,t)}}(),i1(e,t)}var o1=`#ffdc29`,s1=`#9c542c`,c1=new U(41,390/676,10,2200);c1.position.set(0,480,425),c1.lookAt(0,0,-28),c1.updateMatrixWorld();var l1=new d;function u1(e,t,n=18){let r=l1.set(e-195,n,t-340).project(c1);return{x:195*(1+r.x),y:338*(1-r.y)}}var d1;function f1(e,t){d1??=function(){let e=pf();e.background=ff([[0,`#0a122e`],[.55,`#1a2754`],[1,`#39487a`]]);let t=new I(new z(360,620),new tt({map:function(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`),n=cr(619);t.fillStyle=`#252f4c`,t.fillRect(0,0,512,512);for(let e=0;e<16;e++){let r=e*32;for(let i=0;i<10;i++){let a=i*54+e%2*26-16;t.fillStyle=[`#35446b`,`#3e4f7a`,`#2e3c5e`][Math.floor(n()*3)],t.beginPath(),t.roundRect(a,r+2,48,27,6),t.fill(),t.fillStyle=`#5f76a833`,t.fillRect(a+4,r+4,40,4)}}let r=new R(e);return r.colorSpace=dt,r}()}));t.rotation.x=-Math.PI/2,t.position.set(0,0,10),e.add(t,function(){let e=new $,t=cr(912);for(let n of[-1,1])for(let r=0;r<6;r++){let i=-220+r*94,a=110+r%2*32,o=[`#3a4870`,`#48406e`,`#2f4b6e`][r%3];e.box(o,n*195,a/2,i,64,a,88),e.box(`#212a47`,n*195,a+4,i,70,8,92);for(let r=34;r<a-18;r+=32){let a=t()>.35;e.box(a?`#ffe082`:`#1b2440`,n*162,r,i-16,2,16,14),e.box(a&&t()>.3?`#ffe082`:`#1b2440`,n*162,r,i+16,2,16,14)}}for(let t of[-1,1])e.drum(`#1f9bd6`,t*116,48,-196,7,8,96,12),e.oval(o1,t*116,100,-196,11,11,11);return e.box(`#1982b8`,0,96,-196,246,16,14),e.box(o1,0,105,-196,250,5,16),e.box(`#2b385c`,0,34,-224,134,68,42),e.box(`#6b82b5`,0,70,-214,144,7,48),e.mesh()}());let n=new I(new z(236,32),new F({color:`#4ef28a`,transparent:!0,opacity:.34}));n.rotation.x=-Math.PI/2,n.position.set(0,.8,-182),e.add(n);let r=em(1,-.35);r.body.position.set(0,74,-210),r.body.scale.setScalar(1.05);let i=new $;i.drum(`#d99728`,22,26,16,6,7,10,10),i.oval(`#fff49e`,22,26,20,6.5,6.5,6.5),r.body.add(i.mesh(.6)),e.add(r.body);let a=new F({color:`#ffe878`,transparent:!0,opacity:.2,depthWrite:!1}),o=new I(new tn(1,1,28,1,!0),a);e.add(o);let s=new F({color:`#fff299`,transparent:!0,opacity:.42,depthWrite:!1}),c=new I(new pn(1,36),s);c.rotation.x=-Math.PI/2,c.position.y=1.4;let l=new F({color:o1}),u=new I(new nr(.94,1,36),l);u.rotation.x=-Math.PI/2,u.position.y=1.8,e.add(c,u);let f=Array.from({length:4},()=>{let t=function(){let e=new $;return e.box(s1,0,16,0,54,32,30),e.box(`#c77a42`,0,33.5,0,56,3.5,32),e.box(`#783a1d`,0,16,16,46,5,2),e.mesh(.75)}();return e.add(t),t}),p=mf(),m=new Map;for(let t of[0,2,3]){let n=em(t,-.45);n.body.scale.setScalar(.92);let r=new I(new z(54,44),p);r.rotation.x=-Math.PI/2,r.position.y=.6;let i=new I(new nr(20,25,32),new F({color:t===0?o1:`#6be8ff`}));i.rotation.x=-Math.PI/2,i.position.y=1.1,e.add(n.body,r,i),m.set(t,{...n,shade:r,ring:i})}let h=[0,1].map(()=>{let t=function(){let e=new $;return e.box(`#d68b42`,0,0,0,26,20,22),e.box(`#f2ba68`,0,10.5,0,27,2,23),e.box(`#ee382b`,0,0,0,27.5,4,5),e.box(`#ee382b`,0,0,0,5,21.5,23.5),e.mesh(.85)}();return e.add(t),t}),g=new d(18,102,-192),_=new d,v=new d(0,-1,0);return(t,n)=>{let i=Z.matches?0:n.time;f.forEach((e,t)=>{let r=n.crates[t];e.visible=!!r,r&&e.position.set(r.x-195,0,r.y-340)});let d=n.beamX-195,p=n.beamY-340;r.pose(i,.2,q(d/150,-.7,.7),0,0,0,n.alert?.5:0),c.position.set(d,1.4,p),c.scale.setScalar(n.beamR),u.position.set(d,1.8,p),u.scale.setScalar(n.beamR),s.color.set(n.alert?`#ff8e59`:`#fff299`),l.color.set(n.alert?`#ff4639`:o1),_.set(d,0,p);let y=_.clone().sub(g),b=y.length();o.position.copy(g).addScaledVector(y,.5),o.scale.set(n.beamR,b,n.beamR),o.quaternion.setFromUnitVectors(v,y.normalize()),a.color.set(n.alert?`#ff7d47`:`#ffe878`);for(let e of n.couriers){let t=m.get(e.id);if(!t)continue;let n=e.x-195,r=e.y-340,a=q(Math.hypot(e.vx,e.vy)/100,0,1);t.body.position.set(n,0,r),t.pose(i,a,q(e.vx/110,-1,1),0,0,q(e.stun,0,1),e.delivered?Math.abs(Math.sin(i*7))*.7:0),t.shade.position.set(n+3,.6,r-3),t.ring.position.set(n,1.1,r),t.ring.visible=e.id===0||e.carrying}h.forEach((e,t)=>{let r=n.parcels[t];if(e.visible=!!r,r){if(r.carrier>=0){let a=n.couriers.find(e=>e.id===r.carrier);a&&(e.position.set(a.x-195,62+Math.sin(i*10+t)*2.5,a.y-340),e.rotation.y=i*1.5)}else e.position.set(r.x-195,13+Math.abs(Math.sin(i*4.5+t))*5,r.y-340),e.rotation.y=i*2.2+t}}),Q(t,e,c1)}}(),d1(e,t)}var p1=`#ffdc29`,m1=`#fff7e0`,h1=new U(41,390/676,10,2200);h1.position.set(0,540,485),h1.lookAt(0,-8,-8),h1.updateMatrixWorld();var g1=new d;function _1(e,t,n=20){let r=g1.set(e-195,n,t-340).project(h1);return{x:195*(1+r.x),y:338*(1-r.y)}}var e0;function t0(e,t){e0??=function(){let e=pf();e.background=ff([[0,`#1298e8`],[.52,`#55d8ff`],[1,`#dff9ff`]]);let t=new I(new z(2200,2200),new F({color:`#14a2de`}));t.rotation.x=-Math.PI/2,t.position.y=-48,e.add(t);let n=new $;for(let e of[-1,1]){n.box(m1,e*172,-16,0,26,56,376),n.box(p1,e*172,13,0,28,4,378),n.box(m1,0,-16,e*174,370,56,26),n.box(p1,0,13,e*174,372,4,28);for(let t of[-1,1])n.drum(`#1f7ec4`,e*172,26,t*174,10,12,24,12),n.oval(p1,e*172,44,t*174,11,12,11)}e.add(n.mesh());let r=new $;r.box(`#ffffff`,0,0,0,66,14,66);let i=r.mesh().geometry,a=function(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.fillRect(0,0,128,128),t.strokeStyle=`#183d6e`,t.lineWidth=8,t.strokeRect(8,8,112,112),t.strokeStyle=`#33a3d1`,t.lineWidth=4,t.strokeRect(18,18,92,92),t.translate(64,64),t.fillStyle=`#1e66a8`;for(let e=0;e<8;e++)t.rotate(Math.PI/4),t.beginPath(),t.moveTo(0,-34),t.quadraticCurveTo(10,-16,0,-6),t.quadraticCurveTo(-10,-16,0,-34),t.fill();t.beginPath(),t.arc(0,0,11,0,Math.PI*2),t.fillStyle=`#f5a81c`,t.fill(),t.strokeStyle=`#183d6e`,t.lineWidth=3,t.stroke();let n=new R(e);return n.colorSpace=dt,n}(),o=new z(58,58),s=new V(`#36d1e8`),c=new V(`#ffbe1c`),l=new V(`#ff4229`),u=Array.from({length:16},(t,n)=>{let r=n%4,c=Math.floor(n/4),l=new B({color:s.clone(),shininess:45,specular:`#ffffff`}),u=new I(i,l),d=new F({map:a,color:s.clone().lerp(new V(`#ffffff`),.45)}),f=new I(o,d);f.rotation.x=-Math.PI/2,f.position.y=7.4,u.add(f);let p=(r-1.5)*72,m=(c-1.5)*72;return u.position.set(p,-4,m),e.add(u),{mesh:u,mat:l,topMat:d,gx:p,gz:m}}),d=new f,p=new $;p.drum(p1,0,14,0,18,22,26,16),p.oval(`#ff4529`,0,30,0,12,12,12),p.drum(`#ff6824`,0,14,0,5.5,5.5,290,12,Math.PI/2);for(let e of[-1,1])p.oval(p1,e*145,14,0,9,9,9);d.add(p.mesh(.75)),e.add(d);let m=mf(),h=J.map((t,n)=>{let r=em(n,-.45);r.body.scale.setScalar(.86);let i=_p();i.position.set(0,67,0),i.visible=!1,r.body.add(i);let a=new I(new z(48,40),m);a.rotation.x=-Math.PI/2;let o=new I(new nr(18,23,28),new F({color:t}));return o.rotation.x=-Math.PI/2,e.add(r.body,a,o),{...r,shade:a,ring:o,crown:i}});return(t,n)=>{let r=Z.matches,i=r?0:n.time;u.forEach((e,t)=>{let a=n.tiles[t];if(a.gone>0){let t=q((4.2-a.gone)/.35,0,1),n=q(1-a.gone/.4,0,1);e.mesh.visible=t<1||n>0,e.mesh.position.set(e.gx,-4-(t-n)*62,e.gz),e.mesh.rotation.set(t*.6,0,t*.4),e.mat.color.copy(l)}else{e.mesh.visible=!0;let n=a.heat>.35&&!r?Math.sin(i*48+t)*2.2*a.heat:0;e.mesh.position.set(e.gx+n,-4,e.gz),e.mesh.rotation.set(0,0,0),a.heat<.5?e.mat.color.copy(s).lerp(c,a.heat*2):e.mat.color.copy(c).lerp(l,(a.heat-.5)*2),e.topMat.color.copy(e.mat.color).lerp(new V(`#ffffff`),.42-a.heat*.25)}}),d.rotation.y=-n.beamAngle;for(let e of n.players){let t=h[e.id],r=e.x-195,a=e.y-340,o=q(Math.hypot(e.vx,e.vy)/110,0,1),s=Math.sin(e.hop*Math.PI),c=e.air>0?q((1.3-e.air)/.35,0,1):0,l=e.air>0?q(1-e.air/.35,0,1):0,u=e.air>0?-52*(c-l)+42*Math.sin(Math.PI*l):s*56;t.body.position.set(r,4+u,a),t.pose(i,e.air>0?0:o,q(e.vx/120,-1,1),0,0,q(e.stun,0,1),e.hop>0?s:e.air>0?.8:0),e.air>0&&(t.body.rotation.z+=Math.sin(c*Math.PI)*1.6),t.crown.visible=e.id===n.leader&&e.air<=0,t.crown.visible&&(t.crown.rotation.y=i*2.6),t.shade.visible=t.ring.visible=e.air<=0,t.shade.position.set(r+3,4.4,a-3),t.ring.position.set(r,4.8,a),t.ring.material.color.set(e.id===n.me?p1:J[e.id])}Q(t,e,h1)}}(),e0(e,t)}var n0=`#fff7df`,r0=`#162544`,i0=`#ffdc29`,a0=`#f0392b`,o0=new U(41,390/676,10,2200);o0.position.set(0,435,425),o0.lookAt(0,10,-28),o0.updateMatrixWorld();var s0=new d;function c0(e,t,n=20){let r=s0.set(e-195,n,t-345).project(o0);return{x:195*(1+r.x),y:338*(1-r.y)}}var l0;function u0(e,t){l0??=function(){let e=pf();e.background=ff([[0,`#1fa2ee`],[.52,`#73e2ff`],[1,`#fff0cc`]]);let t=new I(new z(460,460),new tt({map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=cr(821);t.fillStyle=`#e8d4ad`,t.fillRect(0,0,512,512);for(let e=0;e<14;e++)for(let r=0;r<14;r++)t.fillStyle=[`#f5e4be`,`#edd6aa`,`#e5cca0`][Math.floor(n()*3)],t.fillRect(r*37+2,e*37+2,33,33);t.strokeStyle=`#c49d68`,t.lineWidth=8,t.beginPath(),t.arc(256,256,175,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(256,256,72,0,Math.PI*2),t.stroke();let r=new R(e);return r.colorSpace=dt,r}()}));t.rotation.x=-Math.PI/2,t.position.set(0,0,-10),e.add(t,function(){let e=new $;e.drum(`#f0be86`,0,38,-264,28,32,92,20),e.drum(`#c27d55`,0,82,-264,36,30,10,20),e.drum(n0,0,89,-264,36,36,6,20),e.drum(`#ffe09e`,0,104,-264,30,30,22,20);for(let t=0;t<12;t++){let n=t*Math.PI*2/12;e.box(r0,Math.sin(n)*30.5,104,-264+Math.cos(n)*30.5,5,11,2,n)}e.drum(`#22749c`,0,142,-264,2,36,52,20),e.drum(i0,0,170,-264,1.5,2.8,12,10);for(let[t,n,r]of[[-148,86,`#ff986e`],[-86,72,`#7ce0d4`],[86,76,`#ffd06b`],[148,90,`#ff7d6b`]]){e.box(r,t,n/2,-242,56,n,48),e.box(`#dc452a`,t,n+4,-242,62,10,54);for(let n=0;n<5;n++)e.box(n%2?n0:a0,t-20+n*10,24,-214,10,4,14);for(let r of[-13,13])e.box(r0,t+r,n-22,-217,12,16,2)}return e.mesh()}());let n=new f,r=new I(new nr(.92,1,48),new F({color:i0}));r.rotation.x=-Math.PI/2;let i=new I(new pn(1,48),new F({color:`#fff399`,transparent:!0,opacity:.24,depthWrite:!1}));i.rotation.x=-Math.PI/2;let a=new I(new pn(.38,36),new F({color:`#ffdc29`,transparent:!0,opacity:.56,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.4;let o=new $;for(let e of[-1,1])for(let t of[-1,1])o.box(i0,e*.85,.08,t*.96,.34,.08,.09),o.box(i0,e*.96,.08,t*.85,.09,.08,.34);n.add(i,a,r,o.mesh()),n.position.y=1.6,e.add(n);let s=new f,c=new I(new nr(34,40,32),new F({color:a0,transparent:!0,opacity:.72}));c.rotation.x=-Math.PI/2,c.position.y=1.8,s.add(c);let l=[-14,0,14].map((e,t)=>{let n=function(){let e=new $;return e.oval(`#9fb3c8`,0,10,0,9,8,12),e.oval(`#dce8f5`,0,16,7,6,6,6),e.oval(`#ffaa18`,0,15,13,2.5,2,4),e.oval(`#59738c`,-8,11,-1,3,5,8),e.oval(`#59738c`,8,11,-1,3,5,8),e.mesh(.65)}();return n.position.set(e,0,t===1?-12:10),n.rotation.y=t*2.1,s.add(n),n});s.visible=!1,e.add(s);let u=function(){let e=new f,t=new $;t.box(`#1e3a68`,0,0,0,44,28,22),t.box(n0,0,15,0,44,7,22),t.drum(a0,-14,20,0,4.5,4.5,4,12),t.drum(i0,14,20,0,5.5,5.5,4,12),t.drum(i0,0,-1,14,12,13,10,18,Math.PI/2),t.drum(r0,0,-1,19,9.5,9.5,4,18,Math.PI/2),t.oval(`#4ee2ff`,2,1,21.5,3.2,3.2,1.5),t.drum(`#d9e6f2`,11,28,2,8,4,10,14,Math.PI/2),e.add(t.mesh(.8));let n=new F({color:`#fff8c8`}),r=new I(new pn(7.2,16),n);return r.position.set(11,28,7.5),e.add(r),{group:e,bulb:r,bulbMat:n}}();u.group.position.set(122,92,-150),u.group.scale.setScalar(.86),e.add(u.group);let d=mf(),p=J.map((t,n)=>{let r=em(n,-.35);r.body.scale.setScalar(.9);let i=_p();i.position.set(0,67,0),i.visible=!1,r.body.add(i);let a=new I(new z(52,44),d);a.rotation.x=-Math.PI/2;let o=new I(new nr(19,24,28),new F({color:t}));return o.rotation.x=-Math.PI/2,e.add(r.body,a,o),{...r,shade:a,ring:o,crown:i}});return(t,r)=>{let i=Z.matches?0:r.time;n.position.set(r.frameX-195,1.6,r.frameY-345),n.scale.setScalar(r.frameR),u.group.position.set(122+Math.sin(i*1.9)*6,92+Math.cos(i*2.6)*5,-150),u.group.lookAt(r.frameX-195,14,r.frameY-345),u.bulb.scale.setScalar(r.posing?2.4:1),u.bulbMat.color.set(r.posing?`#ffffff`:`#ffe888`),s.visible=r.hasPigeon,r.hasPigeon&&(s.position.set(r.pigeonX-195,0,r.pigeonY-345),l.forEach((e,t)=>{e.position.y=Math.abs(Math.sin(i*7+t*1.7))*8,e.rotation.y=i*1.6+t*2.1}));for(let e of r.players){let t=p[e.id],n=e.x-195,a=e.y-345,o=q(Math.hypot(e.vx,e.vy)/110,0,1),s=r.posing?Math.abs(Math.sin(i*10+e.id))*18:0;t.body.position.set(n,s,a),t.pose(i,r.posing?.3:o,r.posing?0:q(e.vx/120,-1,1),0,q(e.dash/.18,0,1),q(e.stun/.35,0,1),r.posing?.9:0),t.crown.visible=e.id===r.leader,t.crown.visible&&(t.crown.rotation.y=i*2.6),t.shade.position.set(n+3,.8,a-3),t.ring.position.set(n,1.2,a),t.ring.material.color.set(e.id===r.me?i0:J[e.id])}Q(t,e,o0)}}(),l0(e,t)}var d0=`#fff7df`,f0=`#152442`,p0=`#ffcf24`,m0=`#ee382b`,h0=`#c98042`,g0=`#d98a2b`;function _0(){let e=new $;return e.hoop(g0,0,0,0,15,4.4),e.hoop(`#ffe8a6`,0,2.4,0,15,1.3),e.mesh(.75)}var ev=new f,tv=new U(41,390/676,10,2200);tv.position.set(0,468,472),tv.lookAt(0,14,-36),tv.updateMatrixWorld();var nv=new d;function rv(e,t,n=20){let r=ev.localToWorld(nv.set(e-195,n,t-355)).project(tv);return{x:195*(1+r.x),y:338*(1-r.y)}}var iv;function av(e,t){iv??=function(){let e=pf();e.background=ff([[0,`#1692e8`],[.52,`#5ed8ff`],[1,`#dff9ff`]]);let t=new K({uniforms:{time:{value:0}},vertexShader:`varying vec2 uvPos;
      void main() {
        uvPos = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`uniform float time;
      varying vec2 uvPos;
      void main() {
        vec2 p = uvPos * 32.0;
        float w1 = sin(p.x * 1.3 + time * 1.9 + sin(p.y * 0.9 - time * 1.1));
        float w2 = cos(p.y * 1.7 - time * 2.2 + cos(p.x * 1.1));
        float crest = smoothstep(0.62, 0.94, (w1 + w2) * 0.5);
        float glint = smoothstep(0.92, 0.99, sin(p.x * 3.1 - time * 3.4) * cos(p.y * 2.8 + time * 2.6));
        vec3 deep = vec3(0.05, 0.48, 0.78);
        vec3 shallow = vec3(0.14, 0.76, 0.92);
        vec3 col = mix(deep, shallow, smoothstep(0.15, 0.85, uvPos.y) * 0.7 + crest * 0.35);
        col += vec3(0.88, 0.97, 1.0) * (crest * 0.22 + glint * 0.45);
        gl_FragColor = vec4(col, 1.0);
      }`}),n=new I(new z(2400,2400),t);n.rotation.x=-Math.PI/2,n.position.y=-32,e.add(n,ev),ev.add(function(){let e=new $;e.box(`#7a3f22`,0,-14,0,340,24,380),e.box(h0,0,-1,0,330,4,370);for(let t=-140;t<=140;t+=28)e.box(`#9e5928`,t,1.3,0,2,1,366);for(let t of[-1,1])e.box(d0,t*168,18,0,12,34,376),e.box(`#f29c2b`,t*168,36,0,16,6,380),e.hoop(m0,t*176,18,-40,16,4.5),e.hoop(d0,t*176,18,60,16,4.5);return e.box(d0,0,18,-190,346,34,14),e.box(`#f29c2b`,0,36,-190,352,6,18),e.drum(`#f5be18`,-132,46,-214,19,21,56,16),e.drum(f0,-132,74,-214,20,19,14,16),e.hoop(`#fff4b8`,-132,62,-214,20,2.2),e.mesh()}());let r=new F({color:`#ffffff`,transparent:!0,opacity:.62}),i=Array.from({length:4},()=>{let e=new I(new mn(11,10,8),r);return ev.add(e),e}),a=function(){let e=new f,t=new $;t.oval(`#19386b`,0,26,0,34,32,28),t.box(d0,0,26,25,18,36,6);for(let e of[-1,1])t.box(p0,e*32,44,0,14,7,16),t.oval(p0,e*10,32,27,3.2,3.2,2),t.oval(p0,e*10,18,27,3.2,3.2,2),t.oval(`#ff9a14`,e*16,-2,8,13,6,18);t.oval(d0,0,74,4,32,28,28),t.drum(d0,0,52,2,16,18,18,16);for(let e of[-1,1])t.oval(f0,e*13,79,28,5.2,7.2,3),t.oval(`#ffffff`,e*13-1.5,82,30.8,1.9,2.2,1),t.box(f0,e*14,88,27,13,3.5,3,e*.28),t.oval(`#ff9199`,e*22,70,23,5,3,2);return t.oval(`#ffb512`,0,69,34,15,7.5,17),t.oval(`#e67b08`,0,62,30,12,5.5,13),t.oval(`#ffb512`,0,66,48,7.5,6.5,7),t.drum(`#142a52`,0,102,4,34,26,14,20),t.drum(d0,0,109,4,37,34,8,20),t.hoop(p0,0,96,4,27,2.6),t.box(f0,0,94,26,36,4,18),t.oval(p0,0,106,36,7,7,3),e.add(t.mesh(1.3)),{root:e,wings:[-1,1].map(t=>{let n=new $;n.oval(d0,t*26,0,-4,30,12,18,t*.2),n.oval(`#b7d5ed`,t*46,-4,-6,18,9,14,t*.35);let r=n.mesh(1);return r.position.set(t*28,38,-2),e.add(r),{s:t,wing:r}}),neckRings:Array.from({length:6},(t,n)=>{let r=new $;r.hoop(g0,0,0,0,22,5.2),r.hoop(`#fff0ba`,0,2.8,0,22,1.4);let i=r.mesh(.75);return i.position.set(0,44+n*4.2,2),i.visible=!1,e.add(i),i})}}();ev.add(a.root);let o=new F({color:m0,transparent:!0,opacity:.72}),s=new I(new nr(34,44,36),o);s.rotation.x=-Math.PI/2,s.position.y=3,s.visible=!1,ev.add(s);let c=mf(),l=J.map((e,t)=>{let n=em(t,-.45);n.body.scale.setScalar(.86);let r=new I(new z(50,42),c);r.rotation.x=-Math.PI/2,r.position.y=1.6;let i=new I(new nr(19,24,28),new F({color:t?e:p0}));return i.rotation.x=-Math.PI/2,i.position.y=2,ev.add(n.body,r,i),{...n,shade:r,ring:i}}),u=Array.from({length:4},()=>{let e=function(){let e=new $;return e.box(`#a8582a`,0,16,0,40,32,40),e.box(`#e39b56`,0,33.5,0,42,3.5,42),e.box(p0,0,16,21.2,32,6,2),e.mesh(.8)}();return e.visible=!1,ev.add(e),e}),d=Array.from({length:8},()=>{let e=_0();return e.visible=!1,ev.add(e),e}),p=_0();return p.visible=!1,ev.add(p),(n,r)=>{let o=Z.matches,c=o?0:r.time;t.uniforms.time.value=c,ev.rotation.z=-r.tiltX*.16,ev.position.y=Math.sin(c*2.4)*3.5,i.forEach((e,t)=>{let n=(c*.55+t/i.length)%1;e.visible=!o,e.position.set(-132-n*38,86+n*64,-214-n*22),e.scale.setScalar(Math.max(.01,Math.sin(n*Math.PI)*(.7+n*.9)))});let f=+(r.phase===3),m=f?228:468,h=f?428:472;tv.position.y+=(m-tv.position.y)*(o?1:.14),tv.position.z+=(h-tv.position.z)*(o?1:.14),tv.lookAt(0,f?52:14,f?-115:-36),tv.updateMatrixWorld();let g=r.gagaX-195,_=r.gagaY-355,v=r.phase===1?42+Math.sin(c*4)*10:r.phase===2?78-r.gagaDive*70:6+Math.abs(Math.sin(c*5))*7;if(a.root.position.set(g,v,_),a.root.scale.setScalar(r.phase===3?1.12:.96),a.root.rotation.y=Math.sin(c*2.4)*.25,a.wings.forEach(({s:e,wing:t})=>{t.rotation.z=e*(r.phase===3?Math.sin(c*6)*.22:Math.sin(c*10)*.55)}),a.neckRings.forEach((e,t)=>{e.visible=t<r.neckCount}),s.visible=r.phase===2,s.visible&&(s.position.set(g,3,_),s.scale.setScalar(.85+Math.sin(c*14)*.18)),u.forEach((e,t)=>{let n=r.crates[t];e.visible=r.phase===1&&!!n,e.visible&&n&&e.position.set(n.x-195,1,n.y-355)}),d.forEach((e,t)=>{let n=r.simits[t];e.visible=r.phase<3&&!!n&&n.active,e.visible&&n&&(e.position.set(n.x-195,12+Math.sin(c*5+t)*3,n.y-355),e.rotation.set(.35,c*2.4+t,0))}),p.visible=!!r.toss,r.toss){let e=r.toss.progress,t=r.toss.x-195,n=110+-265*e,i=26+96*Math.sin(e*Math.PI)+46*e;p.position.set(t,i,n),p.rotation.set(e*3,c*14,0),p.scale.setScalar(1.35)}for(let e of r.players){let t=l[e.id],n=r.phase<3||e.id===0;if(t.body.visible=t.shade.visible=t.ring.visible=n,!n)continue;let i=e.x-195,a=e.y-355,o=q(Math.hypot(e.vx,e.vy)/110,0,1);t.body.position.set(i,2,a),t.pose(c,o,q(e.vx/120,-1,1),0,0,q(e.stun,0,1),0),t.shade.position.set(i+3,1.6,a-3),t.ring.position.set(i,2,a)}Q(n,e,tv)}}(),iv(e,t)}var ov=`#fff7df`,sv=`#ffdc29`,cv=`#c45435`,lv=new U(41,390/676,10,2200);lv.position.set(0,495,420),lv.lookAt(0,-10,-8),lv.updateMatrixWorld();var uv=new d;function dv(e,t,n=20){let r=uv.set(e-195,n,t-340).project(lv);return{x:195*(1+r.x),y:338*(1-r.y)}}var fv=[`#ff5247`,`#35a2ff`,`#7ce034`,`#ff80be`],pv=[`#ff9e96`,`#8fd3ff`,`#baf285`,`#ffc2e0`],mv;function hv(e,t){mv??=function(){let e=pf();e.background=ff([[0,`#1ea2ee`],[.52,`#73e2ff`],[1,`#fff0cc`]]);let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=new R(t);r.colorSpace=dt;let i=new I(new z(288,288),new tt({map:r}));i.rotation.x=-Math.PI/2,i.position.y=0,e.add(i);let a=new $;a.box(`#78be4b`,0,-2,0,1200,2,1200);for(let e of[-1,1])a.box(cv,e*162,14,0,24,30,344),a.box(ov,e*162,30,0,28,4,348),a.box(cv,0,14,e*162,344,30,24),a.box(ov,0,30,e*162,348,4,28);a.drum(`#5b6f8a`,0,56,-162,5,6,72,10),a.box(ov,0,92,-156,66,42,6),a.box(`#ee382b`,0,88,-152.5,28,22,1),a.hoop(`#ff6b24`,0,77,-142,12,2.2);for(let[e,t,n]of[[-162,-90,`#ff5247`],[162,-70,`#35a2ff`],[-162,85,`#7ce034`],[162,95,`#ff80be`]])a.drum(n,e,35,t,5,5,26,10,Math.PI/2);e.add(a.mesh());let o=mf(),s=J.map((t,n)=>{let r=em(n,-.45);r.body.scale.setScalar(.82);let i=_p();i.position.set(0,67,0),i.visible=!1,r.body.add(i);let a=new I(new z(46,38),o);a.rotation.x=-Math.PI/2;let s=new I(new nr(17,22,28),new F({color:n?t:sv}));return s.rotation.x=-Math.PI/2,e.add(r.body,a,s),{...r,shade:a,ring:s,crown:i}});return(t,i)=>{let a=Z.matches?0:i.time;n.fillStyle=`#d9cfba`,n.fillRect(0,0,512,512);for(let e=0;e<16;e++)for(let t=0;t<16;t++){let r=e*16+t,a=t*32,o=e*32,s=i.owner[r],c=i.trail[r];s>=0?(n.fillStyle=fv[s],n.fillRect(a+1,o+1,30,30),n.fillStyle=`rgba(255,255,255,0.18)`,n.fillRect(a+3,o+3,26,4)):(n.fillStyle=(e+t)%2?`#e4dbc6`:`#dcd2bc`,n.fillRect(a+1,o+1,30,30)),c>=0&&(n.fillStyle=pv[c],n.fillRect(a+5,o+5,22,22),n.strokeStyle=`#ffffff`,n.lineWidth=2,n.strokeRect(a+6,o+6,20,20))}r.needsUpdate=!0;for(let e of i.players){let t=s[e.id],n=e.x-195,r=e.y-340,o=q(Math.hypot(e.vx,e.vy)/110,0,1);t.body.position.set(n,1,r),t.pose(a,o,q(e.vx/110,-1,1),0,0,q(e.stun,0,1),0),t.crown.visible=e.id===i.leader,t.crown.visible&&(t.crown.rotation.y=a*2.5),t.shade.position.set(n+3,1.2,r-3),t.ring.position.set(n,1.6,r)}Q(t,e,lv)}}(),mv(e,t)}var gv=`#fff7df`,_v=`#152442`,ey=`#ffdc29`,ty=`#b86832`,ny;function ry(e,t){ny??=function(){let e=pf();e.background=ff([[0,`#1395e8`],[.52,`#5ad8ff`],[1,`#dff9ff`]]);let t=new U(42,390/676,10,2200);t.position.set(0,345,565),t.lookAt(0,14,-8);let n={value:0},r=new I(new z(2e3,2e3),new K({uniforms:{uTime:n},vertexShader:`varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      uniform float uTime; varying vec2 p;
      void main(){
        float a=sin(p.x*.04+uTime*1.6)+cos(p.y*.09+uTime*1.1);
        vec3 c=mix(vec3(.04,.46,.82),vec3(.08,.82,.92),1.-smoothstep(-260.,260.,p.y));
        c+=.035*a+vec3(.26,.22,.14)*smoothstep(1.65,1.8,a);
        gl_FragColor=vec4(c,1.);
      }`}));r.rotation.x=-Math.PI/2,r.position.y=-4,e.add(r,function(){let e=new $;e.box(`#6b381e`,0,-6,138,360,26,98),e.box(ty,0,8,138,354,4,92);for(let t=-156;t<=156;t+=26)e.box(`#8f4c24`,t,10.5,138,2,1,90);for(let t of[-148,-44,44,148])e.drum(_v,t,18,96,7,8,16,10),e.oval(ey,t,27,96,7.5,3,7.5);return e.mesh()}());let i=[-98,0,98],a=[function(){let e=new $;return e.oval(`#d9422b`,0,2,0,32,12,48),e.oval(gv,0,8,0,30,5,46),e.box(ty,0,10,0,42,4,12),e.box(ey,0,10,22,34,4,10),e.mesh(.85)}(),function(){let e=new $;return e.oval(`#1d96d6`,0,4,0,42,14,62),e.oval(gv,0,12,0,40,6,60),e.box(gv,0,24,-18,56,20,40),e.box(`#1d96d6`,0,36,-18,60,5,44),e.box(_v,0,26,2.5,44,10,2),e.mesh(.85)}(),function(){let e=new $;e.oval(gv,0,6,0,52,16,74),e.oval(_v,0,2,0,52,7,74),e.box(gv,0,26,-12,76,26,86),e.box(`#f29c2b`,0,39,-12,82,4,92),e.drum(ey,0,54,-24,9,10,26,14),e.drum(_v,0,68,-24,9.5,9.5,7,14);for(let t=-2;t<=2;t++)e.box(_v,t*14,28,32,9,9,2);return e.mesh(.85)}()].map((t,n)=>{let r=new f;r.add(t),r.position.set(i[n],0,-24);let a=new I(new nr(38+n*6,44+n*6,36),new F({color:ey}));return a.rotation.x=-Math.PI/2,a.position.set(i[n],.5,-24),e.add(r,a),{g:r,ring:a,baseX:i[n]}}),o=J.map((t,n)=>{let r=em(n,-.25);return r.body.scale.setScalar(.84),e.add(r.body),r});return(r,s)=>{let c=Z.matches?0:s.time;n.value=c,a.forEach((e,t)=>{if(e.ring.visible=t===s.selected&&s.phase!==`sail`,s.phase===`sail`){if(s.sunk[t]){let t=q(s.phaseProgress*1.4,0,1);e.g.position.set(e.baseX,-t*46,-24),e.g.rotation.set(t*.45,0,t*.72)}else{let n=s.phaseProgress*180;e.g.position.set(e.baseX,Math.sin(c*4+t)*2,-24-n),e.g.rotation.set(0,0,Math.sin(c*3+t)*.05)}}else e.g.position.set(e.baseX,Math.sin(c*3+t)*2.5,-24),e.g.rotation.set(0,0,Math.sin(c*2.2+t)*.06)});let l=[0,0,0];o.forEach((e,t)=>{let n=s.choices[t];if((s.phase!==`pick`||t===0)&&n>=0){let r=l[n]++,o=i[n]+(r-.5)*22,u=a[n].g.position.y,d=a[n].g.position.z,f=s.phase===`sail`&&s.sunk[n];e.body.position.set(o,u+(f?10:18+n*6),d+12),e.pose(c,.2,0,0,0,f?.9:0,s.phase===`sail`&&!f?Math.abs(Math.sin(c*8+t))*.8:0)}else e.body.position.set(-90+t*60,12,126),e.pose(c,.15,Math.sin(c*2+t)*.12,0,0,0,0)}),Q(r,e,t)}}(),ny(e,t)}var iy=`#ffdc29`,ay=new U(41,390/676,10,2200);ay.position.set(0,520,460),ay.lookAt(0,-10,-8),ay.updateMatrixWorld();var oy=new d;function sy(e,t,n=16){let r=oy.set(e-195,n,t-340).project(ay);return{x:195*(1+r.x),y:338*(1-r.y)}}var cy;function ly(e,t){cy??=function(){let e=pf();e.background=ff([[0,`#1fa5ee`],[.52,`#73e2ff`],[1,`#fff0cc`]]);let t=new I(new z(1400,1400),new tt({color:`#78be4b`}));t.rotation.x=-Math.PI/2,t.position.y=-2;let n=new I(new z(330,330),new tt({map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=cr(519);t.fillStyle=`#e5c088`,t.fillRect(0,0,512,512);for(let e=0;e<600;e++)t.fillStyle=e%2?`#d4aa6e`:`#f2d4a2`,t.fillRect(n()*512,n()*512,5,5);t.translate(256,256),t.beginPath(),t.arc(0,0,224,0,Math.PI*2),t.fillStyle=`rgba(255,248,224,0.18)`,t.fill(),t.strokeStyle=`#fff9e6`,t.lineWidth=10,t.stroke(),t.beginPath(),t.arc(0,0,128,0,Math.PI*2),t.fillStyle=`rgba(42,190,235,0.22)`,t.fill(),t.strokeStyle=`#38d2ff`,t.lineWidth=8,t.stroke(),t.beginPath(),t.arc(0,0,56,0,Math.PI*2),t.fillStyle=`rgba(255,220,41,0.52)`,t.fill(),t.strokeStyle=iy,t.lineWidth=8,t.stroke();let r=new R(e);return r.colorSpace=dt,r}()}));n.rotation.x=-Math.PI/2,n.position.y=0,e.add(t,n);let r=new $;for(let e=0;e<20;e++){let t=e*Math.PI*2/20;r.oval(e%2?`#c2b097`:`#d6c5ab`,Math.cos(t)*168,6,Math.sin(t)*168,16,8,14)}r.box(`#9c562c`,0,16,-210,160,10,28),r.box(`#783e1c`,0,30,-222,160,20,6),e.add(r.mesh());let i=J.map((t,n)=>{let r=em(n,-.25);r.body.scale.setScalar(.74);let i=Math.PI*.75+Math.PI/2*n;return r.body.position.set(Math.cos(i)*172,0,Math.sin(i)*172),r.body.lookAt(0,0,0),e.add(r.body),r}),a=mf(),o=J.map((t,n)=>{let r=function(e){let t=new $,n=J[e],r=[`#fff5b0`,`#c7f4ff`,`#e4ff9e`,`#ffe0f2`][e];return t.oval(n,0,0,0,16,16,16),t.hoop(r,0,0,0,15.6,2.4),t.oval(`#ffffff`,-5,7,10,4.5,3,2.5),t.mesh(.85)}(n),i=new I(new z(38,32),a);i.rotation.x=-Math.PI/2,i.position.y=.8;let o=new I(new nr(17,21,24),new F({color:t}));return o.rotation.x=-Math.PI/2,o.position.y=1.2,e.add(r,i,o),{mesh:r,sh:i,ring:o}});return(t,n)=>{let r=Z.matches?0:n.time;i.forEach((e,t)=>{e.pose(r,.2,Math.sin(r*2+t)*.15,0,0,0,n.aiming?0:Math.abs(Math.sin(r*7+t))*.45)});for(let e of n.balls){let t=o[e.id],r=e.x-195,i=e.y-340;t.mesh.visible=t.sh.visible=t.ring.visible=!e.out,e.out||(t.mesh.position.set(r,16,i),t.mesh.rotation.x+=e.vy*.0025,t.mesh.rotation.z-=e.vx*.0025,t.sh.position.set(r+3,.8,i-3),t.ring.position.set(r,1.2,i),t.ring.material.color.set(e.id===n.me?iy:J[e.id]))}Q(t,e,ay)}}(),cy(e,t)}var uy=`#fff7df`,dy=`#152442`,fy=`#ffdc29`,py=`#ee3228`,my=`#7d92a8`,hy=`#28d2f5`,gy=1050;function _y(e,t){let n=new $,r=t?hy:my,i=t?`#fff3a0`:`#d6a43e`;if(e===`I`){n.drum(r,0,0,0,12,12,74,16);for(let e of[-32,32])n.drum(i,0,e,0,15.5,15.5,7,16)}else n.drum(r,0,18,0,12,12,38,16),n.drum(r,18,0,0,12,12,38,16,Math.PI/2),n.oval(r,0,0,0,13.5,13.5,13.5),n.drum(i,0,32,0,15.5,15.5,7,16),n.drum(i,32,0,0,15.5,15.5,7,16,Math.PI/2);return n.mesh(.85)}var e2;function t2(e,t){e2??=function(){let e=pf();e.background=ff([[0,`#184478`],[.5,`#2b6da8`],[1,`#589ad1`]]);let t=new U(Math.atan(338/gy)*360/Math.PI,390/676,20,2200);t.position.set(0,0,gy),t.lookAt(0,0,0);let n=new $;n.box(dy,0,-6,-24,332,332,16),n.box(`#2a3f63`,0,-6,-18,322,322,10);for(let e=0;e<16;e++){let t=(e%4-1.5)*76,r=-6-(Math.floor(e/4)-1.5)*76;n.box((e+Math.floor(e/4))%2?`#34507d`:`#3d5c8f`,t,r,-12,70,70,6)}e.add(n.mesh());let r=function(){let e=new $;e.drum(py,0,0,0,15,17,36,16),e.oval(py,0,18,0,15,10,15),e.drum(fy,0,27,0,6,8,6,12);for(let t of[-1,1])e.drum(fy,t*16,4,0,6,6,9,10,Math.PI/2);return e.mesh(.85)}();r.position.set(-114,166,4),e.add(r);let i=function(){let e=new $;return e.drum(`#ff3814`,0,8,0,2,22,46,14),e.drum(`#ff5c14`,-13,2,2,1.5,13,30,12),e.drum(`#ff5c14`,13,2,2,1.5,13,30,12),e.oval(`#ff3814`,0,-14,0,21,13,14),e.drum(`#ffaa14`,0,1,7,1.5,14,30,12),e.oval(`#ffea4d`,0,-10,12,9,10,6),e.mesh(.75)}();i.position.set(114,-172,8),e.add(i);let a=new I(new rt(24,5,10,24),new F({color:`#8ef5ff`,transparent:!0,opacity:.85}));a.position.copy(i.position),a.visible=!1,e.add(a);let o=new B({color:`#58ecff`,shininess:90}),s=Array.from({length:6},()=>{let t=new I(new mn(5,8,6),o);return t.visible=!1,e.add(t),t}),c=Array.from({length:16},(t,n)=>{let r=new f,i=(n%4-1.5)*76,a=-6-(Math.floor(n/4)-1.5)*76;r.position.set(i,a,4);let o={I0:_y(`I`,!1),I1:_y(`I`,!0),L0:_y(`L`,!1),L1:_y(`L`,!0)};return Object.values(o).forEach(e=>{e.visible=!1,r.add(e)}),e.add(r),{group:r,variants:o,curRot:0}}),l=new $;return l.box(`#c75234`,0,240,-60,440,120,20),l.box(uy,0,182,-55,440,8,22),e.add(l.mesh()),(n,r)=>{let o=Z.matches,l=o?0:r.time;for(let e=0;e<16;e++){let t=r.cells[e],n=c[e],i=-t.rot*(Math.PI/2),a=i-n.curRot;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;n.curRot=o?i:n.curRot+a*.32,n.group.rotation.z=n.curRot,n.variants.I0.visible=t.kind===`I`&&!t.wet,n.variants.I1.visible=t.kind===`I`&&t.wet,n.variants.L0.visible=t.kind===`L`&&!t.wet,n.variants.L1.visible=t.kind===`L`&&t.wet}let u=r.extinguished>0;if(i.visible=!u,i.visible&&i.scale.set(1+Math.sin(l*14)*.1,1+Math.cos(l*16)*.14,1),a.visible=u,u){let e=1-q(r.extinguished,0,1);a.scale.setScalar(.5+e*1.4),s.forEach((t,n)=>{t.visible=!0;let r=n*Math.PI*2/6+l*4;t.position.set(i.position.x+Math.cos(r)*(12+e*44),i.position.y+Math.sin(r)*(12+e*44),16)})}else for(let e of s)e.visible=!1;Q(n,e,t)}}(),e2(e,t)}var n2=`#fff7df`,r2=`#ffdc29`,i2=`#ee3228`,a2=`#e6a34c`,o2=`#b87228`,s2=[`#ff5e84`,`#6fe06a`,`#ffdd38`,`#fff5d6`,`#7b432a`,`#48d9ff`];function c2(e,t=!1){let n=new $;n.oval(e,0,4,0,20,16,20);for(let t=0;t<6;t++){let r=t*Math.PI*2/6;n.oval(e,Math.cos(r)*14,-4,Math.sin(r)*14,8,6,8)}return t&&n.oval(n2,0,21,0,5.5,5.5,5.5),n.mesh(.85)}var l2;function u2(e,t){l2??=function(){let e=pf();e.background=ff([[0,`#1fa2ee`],[.54,`#7be5ff`],[1,`#fff2cc`]]);let t=new U(40,390/676,10,2200);t.position.set(0,132,470),t.lookAt(0,86,-24),e.add(function(){let e=new $;e.box(`#f0d8a8`,0,-56,0,900,12,900),e.box(`#c7432a`,0,-24,-120,420,74,96),e.box(`#fff5d6`,0,14,-120,434,8,108);for(let t=-5;t<=5;t++)e.box(t%2?i2:r2,t*38,198,-110,38,28,56),e.oval(t%2?i2:r2,t*38,184,-84,19,9,9);for(let t of[-135,-45,45,135])e.drum(`#e8b228`,t,174,-84,4,9,13,12);for(let t of[-1,1])e.drum(r2,t*174,96,-108,6,6,176,12);return e.mesh()}());let n=[[0,10,52],[-116,22,-76],[0,22,-88],[116,22,-76]],r=mf(),i=J.map((t,i)=>{let a=em(i,-.1);a.body.scale.setScalar(i===0?.72:.68);let[o,s,c]=n[i];a.body.position.set(o+(i===0?-62:-36),s,c-6);let l=_p();l.position.set(0,67,0),l.visible=!1,a.body.add(l);let u=new I(new z(46,38),r);u.rotation.x=-Math.PI/2,u.position.set(o,s+1,c);let d=function(){let e=new $;return e.drum(a2,0,22,0,20,3,44,18),e.hoop(o2,0,42,0,20,2.2),e.hoop(o2,0,28,0,14,1.5),e.mesh(.85)}();d.scale.setScalar(i===0?1.16:.82),d.position.set(o,s,c);let p=new f;return p.position.set(o,s+(i===0?48:34),c),e.add(a.body,u,d,p),{...a,crown:l,tower:p}}),a=i.map((e,t)=>Array.from({length:14},(n,r)=>{let i=new f,a=s2.map(e=>{let t=c2(e,!1);return t.visible=!1,i.add(t),t}),o=c2(r2,!0);return o.visible=!1,i.add(o),i.scale.setScalar(t===0?1.06:.72),i.visible=!1,e.tower.add(i),{g:i,variants:a,goldMesh:o,idx:r}})),o=new f,s=new $;s.drum(`#cfdbe8`,0,56,0,3.5,3.5,110,10),s.drum(r2,0,4,0,8,8,8,12),o.add(s.mesh(.6));let c=s2.map(e=>{let t=c2(e,!1);return t.position.y=-12,t.visible=!1,o.add(t),t}),l=c2(r2,!0);l.position.y=-12,l.visible=!1,o.add(l),e.add(o);let u=new f,d=s2.map(e=>{let t=c2(e,!1);return t.visible=!1,u.add(t),t}),p=c2(r2,!0);return p.visible=!1,u.add(p),u.visible=!1,e.add(u),(n,r)=>{let s=Z.matches,f=s?0:r.time,m=r.stacks[0].length*22,h=132+Math.max(0,m-55)*.78;t.position.y+=(h-t.position.y)*(s?1:.14),t.lookAt(0,86+Math.max(0,m-55)*.65,-24);let g=128+m;o.visible=!r.falling.active,o.position.set(r.swingX,g,52),o.rotation.z=-r.swingX*.0024,c.forEach((e,t)=>e.visible=!r.nextGolden&&t===r.nextCol%s2.length),l.visible=r.nextGolden,u.visible=r.falling.active,r.falling.active&&(u.position.set(r.falling.x,r.falling.y,52),u.rotation.z=Math.sin(f*14)*.12,d.forEach((e,t)=>e.visible=!r.falling.golden&&t===r.falling.col%s2.length),p.visible=r.falling.golden),i.forEach((e,t)=>{let n=r.stacks[t];e.tower.rotation.z=t===0?Math.sin(f*4.5)*q(r.wobble*.04,0,.14):Math.sin(f*3+t)*.03,e.crown.visible=t===r.leader,e.crown.visible&&(e.crown.rotation.y=f*2.5),e.pose(f,.18,Math.sin(f*2+t)*.14,0,0,0,t===r.leader?Math.abs(Math.sin(f*5))*.45:0);let i=t===0?22:15;a[t].forEach((e,r)=>{let a=n[r];e.g.visible=!!a,a&&(e.g.position.set(a.dx*(t===0?1:.55),r*i,0),e.variants.forEach((e,t)=>e.visible=!a.golden&&t===a.col%s2.length),e.goldMesh.visible=a.golden)})}),Q(n,e,t)}}(),l2(e,t)}var d2=`#ee3228`,f2=`#e0d2b8`,p2;function m2(e,t){p2??=function(){let e=pf();e.background=ff([[0,`#1aa0ee`],[.54,`#73e2ff`],[1,`#fff0cc`]]);let t=new U(40,390/676,10,2200);t.position.set(165,275,395),t.lookAt(0,18,0),e.add(function(){let e=new $;e.box(`#6dbd4a`,0,-14,0,1200,12,1200),e.box(f2,0,-6,0,390,8,520),e.drum(`#f5ebd6`,0,2,0,74,78,12,32),e.drum(`#2488b8`,0,3,0,62,62,11,32);for(let t of[-1,1])e.drum(`#784220`,t*158,22,-185,8,10,44,10),e.drum(`#2f8f3d`,t*158,72,-185,4,28,76,12),e.drum(`#3ca84a`,t*130,56,-210,4,22,62,12);return e.mesh()}());let n={value:0},r=new I(new z(120,120),new K({uniforms:{uTime:n},transparent:!0,vertexShader:`varying vec2 p; void main(){ p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`
        uniform float uTime; varying vec2 p;
        void main(){
          float r=length(p); if(r>1.) discard;
          float ring=sin(r*18.-uTime*6.)*.5+.5;
          vec3 col=mix(vec3(.08,.62,.92),vec3(.38,.92,1.),ring*.45+(1.-r)*.35);
          gl_FragColor=vec4(col,.92);
        }`}));r.rotation.x=-Math.PI/2,r.position.y=9.2,e.add(r);let i=function(){let e=new f,t=new $;return t.drum(`#d99838`,0,0,0,5.5,5.5,290,12,Math.PI/2),t.oval(d2,0,0,0,10,10,8),t.box(d2,10,-10,0,7,18,4,.35),t.box(d2,-10,-10,0,7,18,4,-.35),e.add(t.mesh(.7)),e}();i.rotation.y=Math.PI/2,e.add(i);let a=new F({color:`#c4f8ff`,transparent:!0,opacity:.78}),o=Array.from({length:6},()=>{let t=new I(new mn(5.5,8,6),a);return e.add(t),t}),s=mf(),c=J.map((t,n)=>{let r=em(n,-.25);r.body.scale.setScalar(.92);let i=new I(new z(50,42),s);return i.rotation.x=-Math.PI/2,i.position.y=.8,e.add(r.body,i),{...r,shade:i}});return(r,a)=>{let s=Z.matches,l=s?0:a.time;n.value=l;let u=a.ropeZ*.78,d=Math.sin(l*24)*(1.2+a.pullBurst*2.4);i.position.set(d*.6,26,u),i.rotation.x=Math.sin(l*16)*.025;let f=[[14,92,Math.PI],[-14,148,Math.PI],[-14,-92,0],[14,-148,0]],p=Math.max(a.pullBurst,a.rivalBurst);c.forEach((e,t)=>{let n=a.flip?(t+2)%4:t,[r,i,o]=f[n],s=i+u,c=Math.abs(s)<58,d=n<2?-.26-a.pullBurst*.25:.26+a.rivalBurst*.25;e.body.position.set(r,c?-6:2,s),e.body.rotation.set(d,o,0),e.pose(l,.75+p*.3,0,0,q(p,0,1),c?.9:0,0),e.shade.position.set(r+2,.8,s-2),e.shade.visible=!c}),o.forEach((e,t)=>{let n=(l*1.4+t/o.length)%1,r=t*Math.PI*2/o.length+l*.8;e.visible=!s,e.position.set(Math.cos(r)*(14+n*34),10+Math.sin(n*Math.PI)*(24+(a.surgeNow?12:0)),Math.sin(r)*(14+n*34)),e.scale.setScalar(Math.max(.05,Math.sin(n*Math.PI)))}),Q(r,e,t)}}(),p2(e,t)}var h2=`#fff7df`,g2=`#152442`,_2=`#ffdc29`,e4=`#ee3228`;function t4(e){let t=new $,n=e?`#58f2ff`:_2,r=e?15:11;t.oval(n,0,0,0,r,r,r*.55);for(let n=0;n<5;n++){let i=n*Math.PI*2/5;t.oval(e?_2:h2,Math.cos(i)*r*.85,Math.sin(i)*r*.85,0,r*.42,r*.42,r*.35)}return t.mesh(.75)}var n4=new U(41,390/676,10,2200);n4.position.set(0,325,445),n4.lookAt(0,34,-12),n4.updateMatrixWorld();var r4=new d;function i4(e,t,n=24){let r=r4.set(e,n,t).project(n4);return{x:195*(1+r.x),y:338*(1-r.y)}}var a4;function o4(e,t){a4??=function(){let e=pf();e.background=ff([[0,`#189ef0`],[.52,`#6ce2ff`],[1,`#fff2cc`]]);let t=function(){let e=new $;e.box(`#6fc24c`,0,-56,0,1200,12,1200);for(let[t,n,r]of[[-168,92,`#ff8e66`],[-82,74,`#70dbd0`],[82,82,`#ffd06b`],[168,96,`#ff7d6b`]])e.box(r,t,-50+n/2,-260,68,n,46),e.box(`#dc452a`,t,-50+n+5,-260,74,10,52);for(let t=0;t<6;t++){let n=t*Math.PI*2/6;e.drum(`#cddae6`,Math.cos(n)*144,-26,Math.sin(n)*144,7,8,56,10)}return e.drum(g2,0,-4,0,154,158,16,36),e.hoop(e4,0,4,0,146,15),e.hoop(_2,0,6,0,134,5),e.drum(`#1d4b96`,0,1,0,130,130,6,36),e.drum(`#2763bd`,0,4.2,0,92,92,1.5,36),e.hoop(_2,0,5.2,0,46,3.2),e.mesh()}();e.add(t);let n=mf(),r=J.map((t,r)=>{let i=em(r,-.3);i.body.scale.setScalar(.86);let a=_p();a.position.set(0,67,0),a.visible=!1,i.body.add(a);let o=new I(new z(46,38),n);o.rotation.x=-Math.PI/2,o.position.y=5.6;let s=new I(new nr(17,22,28),new F({color:t}));return s.rotation.x=-Math.PI/2,s.position.y=5.8,e.add(i.body,o,s),{...i,crown:a,shade:o,ring:s}}),i=Array.from({length:10},()=>{let t=new f,n=t4(!1),r=t4(!0),i=function(){let e=new $;e.oval(e4,0,0,0,16,18,16);for(let t=0;t<6;t++){let n=t*Math.PI*2/6;e.oval(g2,Math.cos(n)*16,Math.sin(n)*16,0,4,4,4)}return e.oval(`#ff9a8a`,-5,6,11,4.5,3.5,2),e.mesh(.8)}();return t.add(n,r,i),t.visible=!1,e.add(t),{g:t,s:n,m:r,b:i}});return(n,a)=>{let o=Z.matches?0:a.time;t.position.y=-a.matDip*8;for(let e of a.players){let t=r[e.id];t.body.position.set(e.x,6+e.h,e.z);let n=q(Math.hypot(e.vx,e.vz)/110,0,1);t.pose(o,n,q(e.vx/110,-1,1),0,+!!e.stomp,q(e.stun,0,1),q(e.h/110,0,1)),t.crown.visible=e.id===a.leader,t.crown.visible&&(t.crown.rotation.y=o*2.6);let i=q(1.1-e.h/180,.35,1.1);t.shade.position.set(e.x+2,5.6,e.z-2),t.shade.scale.setScalar(i),t.ring.position.set(e.x,5.8,e.z),t.ring.material.color.set(e.id===a.me?_2:J[e.id])}i.forEach((e,t)=>{let n=a.items[t];e.g.visible=!!n&&n.active,e.g.visible&&n&&(e.g.position.set(n.x,n.h+Math.sin(o*4.5+t)*5,n.z),e.g.rotation.y=o*(n.kind===`bomb`?1.4:3.2)+t,e.s.visible=n.kind===`star`,e.m.visible=n.kind===`mega`,e.b.visible=n.kind===`bomb`)}),Q(n,e,n4)}}(),a4(e,t)}var s4=`#fff7df`,c4=`#ffdc29`,l4=`#ee3228`,u4=`#c97e3e`;function d4(e){let t=new $,n=e===`safe`?`#48d66b`:e===`hint`?`#ffd942`:e===`trap`?`#ff4d3d`:u4;return t.box(`#7a3f1e`,0,-4,0,62,7,50),t.box(n,0,1.5,0,58,5,46),t.box(e===`safe`?`#c8ffcf`:s4,0,4.4,0,46,1.2,34),t.mesh(.75)}var f4;function p4(e,t){f4??=function(){let e=pf();e.background=ff([[0,`#1494eb`],[.52,`#5ce0ff`],[1,`#dff9ff`]]);let t=new U(41,390/676,10,2200);t.position.set(0,445,515),t.lookAt(0,10,-28);let n={value:0},r=new I(new z(2200,2200),new K({uniforms:{uTime:n},vertexShader:`varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      uniform float uTime; varying vec2 p;
      void main(){
        float a=sin(p.x*.045+uTime*1.8)+cos(p.y*.08+uTime*1.3);
        vec3 c=mix(vec3(.04,.46,.82),vec3(.09,.82,.94),1.-smoothstep(-280.,280.,p.y));
        c+=.035*a+vec3(.24,.22,.16)*smoothstep(1.62,1.8,a);
        gl_FragColor=vec4(c,1.);
      }`}));r.rotation.x=-Math.PI/2,r.position.y=-48,e.add(r,function(){let e=new $;e.box(`#8c4c24`,0,-6,214,300,16,68),e.box(`#d9904c`,0,3,214,292,4,62),e.box(`#8c4c24`,0,-6,-212,310,16,86),e.box(`#ffe699`,0,3,-212,302,5,78);for(let t of[-1,1])e.drum(s4,t*118,52,-218,10,12,104,14),e.oval(c4,t*118,108,-218,13,13,13),e.stroke(s4,3,[t*144,18,214],[t*144,22,0],[t*144,28,-212]);return e.stroke(c4,6,[-118,104,-218],[-60,134,-218],[0,142,-218],[60,134,-218],[118,104,-218]),e.box(l4,0,126,-216,98,22,6),e.mesh()}());let i=[-102,-34,34,102],a=e=>152-e*60,o=Array.from({length:6},(t,n)=>Array.from({length:4},(t,r)=>{let o=new f;o.position.set(i[r],0,a(n));let s=d4(`unknown`),c=d4(`safe`),l=d4(`hint`),u=d4(`trap`);return o.add(s,c,l,u),e.add(o),{g:o,u:s,s:c,h:l,tr:u}})),s=J.map((t,n)=>{let r=em(n,-.35);r.body.scale.setScalar(.76);let i=_p();i.position.set(0,67,0),i.visible=!1,r.body.add(i);let a=new I(new nr(17,22,24),new F({color:n?t:c4}));return a.rotation.x=-Math.PI/2,e.add(r.body,a),{...r,crown:i,ring:a}});return(r,c)=>{let l=Z.matches?0:c.time;n.value=l;for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=c.planks[e][t],r=o[e][t],i=n.revealed&&n.safe,a=n.revealed&&!n.safe,s=!n.revealed&&n.hint;r.u.visible=!i&&!a&&!s,r.s.visible=i,r.h.visible=s,r.tr.visible=a,r.g.rotation.x=n.open*1.45,r.g.position.y=-n.open*16}for(let e of c.players){let t=s[e.id],n=i[q(e.lane,0,3)]+(e.row<0?(e.id-1.5)*14:0),r=e.row<0?210:e.row>=6?-206:a(e.row),o=Math.sin(e.hop*Math.PI)*34;t.body.position.set(n,5+e.y+o,r),t.pose(l,e.hop>0?.8:.2,0,0,0,e.splash>0?.9:0,e.hop),t.crown.visible=e.id===c.leader,t.crown.visible&&(t.crown.rotation.y=l*2.5),t.ring.position.set(n,5.5,r),t.ring.visible=e.splash<=0}Q(r,e,t)}}(),f4(e,t)}var m4=`#fff7df`,h4=`#152442`,g4=`#ffdc29`,_4=`#ee3228`,e3=new U(41,390/676,10,2200);e3.position.set(0,445,415),e3.lookAt(0,8,-16),e3.updateMatrixWorld();var t3=new d;function n3(e,t,n=24){let r=t3.set(e-195,n,t-345).project(e3);return{x:195*(1+r.x),y:338*(1-r.y)}}var r3;function i3(e,t){r3??=function(){let e=pf();e.background=ff([[0,`#1aa0ee`],[.54,`#73e2ff`],[1,`#fff0cc`]]);let t=new I(new z(372,372),new tt({map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=cr(913);t.fillStyle=`#dec9a4`,t.fillRect(0,0,512,512);for(let e=0;e<12;e++)for(let r=0;r<12;r++)t.fillStyle=[`#ebd7b2`,`#e0c99e`,`#d6bc8e`][Math.floor(n()*3)],t.fillRect(r*43+2,e*43+2,39,39);t.strokeStyle=`#9c5a2b`,t.lineWidth=10,t.strokeRect(20,20,472,472);let r=new R(e);return r.colorSpace=dt,r}()}));t.rotation.x=-Math.PI/2,e.add(t,function(){let e=new $;e.box(`#9e572c`,0,14,-184,384,28,16),e.box(`#9e572c`,-184,14,0,16,28,384),e.box(`#9e572c`,184,14,0,16,28,384),e.box(m4,0,29,-184,390,4,20);for(let t=-4;t<=4;t++)e.box(t%2?`#1e8a52`:m4,t*44,62,-206,44,14,36);for(let t of[-1,1])e.drum(`#734222`,t*158,38,-166,12,15,76,10),e.oval(`#3ca84a`,t*158,92,-166,42,34,42);return e.mesh()}());let n=function(){let e=new f,t=new $;return t.oval(`#e65222`,0,12,0,18,15,18),t.drum(`#ff7a2b`,0,27,0,11,14,10,16),t.oval(g4,0,34,0,4.5,4.5,4.5),t.stroke(`#ff9436`,3.4,[14,12,0],[24,18,0],[28,28,0]),t.stroke(h4,3.2,[-14,24,0],[-24,18,0],[-16,8,0]),e.add(t.mesh(.8)),e}();e.add(n);let r=new F({color:_4,transparent:!0,opacity:.72}),i=new I(new nr(28,38,32),r);i.rotation.x=-Math.PI/2,i.position.y=2.2,e.add(i);let a=new F({color:`#ffffff`,transparent:!0,opacity:.78}),o=Array.from({length:4},()=>{let t=new I(new mn(6,8,6),a);return e.add(t),t}),s=mf(),c=J.map((t,n)=>{let r=em(n,-.35);r.body.scale.setScalar(.88);let i=_p();i.position.set(0,67,0),i.visible=!1,r.body.add(i);let a=new I(new z(50,42),s);a.rotation.x=-Math.PI/2;let o=new I(new nr(18,23,28),new F({color:t}));return o.rotation.x=-Math.PI/2,e.add(r.body,a,o),{...r,crown:i,shade:a,ring:o}});return(t,r)=>{let a=Z.matches,s=a?0:r.time;for(let e of r.players){let t=c[e.id],n=e.x-195,i=e.y-345,a=q(Math.hypot(e.vx,e.vy)/110,0,1);t.body.position.set(n,0,i),t.pose(s,a,q(e.vx/120,-1,1),0,q(e.dash/.18,0,1),q(e.stun/.7,0,1),0),t.crown.visible=e.id===r.leader&&e.id!==r.holder,t.crown.visible&&(t.crown.rotation.y=s*2.5),t.shade.position.set(n+2,.8,i-2),t.ring.position.set(n,1.2,i),t.ring.material.color.set(e.id===r.me?g4:J[e.id])}let l=r.players[r.holder],u=l.x-195,d=l.y-345,f=r.fuseRatio*(a?0:Math.sin(s*36)*5);n.position.set(u+f,68+Math.sin(s*10)*4,d),n.rotation.set(0,s*2.4,Math.sin(s*28)*.16*r.fuseRatio),n.scale.setScalar(1+r.fuseRatio*.34+Math.sin(s*24)*.08*r.fuseRatio),i.position.set(u,2.2,d),i.scale.setScalar(.9+Math.sin(s*(10+r.fuseRatio*18))*.16),o.forEach((e,t)=>{let n=(s*(1.2+r.fuseRatio*1.4)+t/o.length)%1;e.visible=!a,e.position.set(u+Math.sin(s*5+t)*10,98+n*48,d),e.scale.setScalar(Math.max(.05,Math.sin(n*Math.PI)*(.6+r.fuseRatio*.7)))}),Q(t,e,e3)}}(),r3(e,t)}var a3=`#fff7df`,o3=`#ffdc29`,s3=`#ee3228`,c3=`#c97b38`,l3;function u3(e,t){l3??=function(){let e=pf();e.background=ff([[0,`#1396eb`],[.54,`#5edcff`],[1,`#e6faff`]]);let t=new U(42,390/676,10,2400);t.position.set(0,295,480),t.lookAt(0,10,-40);let n={value:0},r={value:0},i=new I(new z(2200,2400),new K({uniforms:{uTime:n,uScroll:r},vertexShader:`varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      uniform float uTime, uScroll; varying vec2 p;
      void main(){
        float z = p.y - uScroll;
        float a = sin(p.x*.055 + uTime*2.) + cos(z*.065 + uTime*1.5);
        vec3 c = mix(vec3(.04,.46,.82), vec3(.1,.82,.94), 1.-smoothstep(-450.,250.,p.y));
        c += .035*a + vec3(.28,.24,.16)*smoothstep(1.62,1.8,a);
        gl_FragColor = vec4(c,1.);
      }`}));i.rotation.x=-Math.PI/2,i.position.y=-2,e.add(i);let a=function(){let e=new f,t=new $,n=[`#ff8e66`,`#ffd26b`,`#6adcd2`,`#ff7066`,`#ffe8a3`];for(let e=0;e<14;e++){let r=140-e*90;for(let i of[-1,1]){let a=44+(e*23+(i>0?11:0))%36;t.box(`#8f5932`,i*188,4,r,52,20,88),t.box(n[(e+(i>0?2:0))%n.length],i*194,14+a/2,r,44,a,56),t.box(`#d9452a`,i*194,17+a,r,48,8,60)}for(let n of[-66,0,66])t.oval(e%2?s3:a3,n,2,r,4.5,4.5,4.5)}return e.add(t.mesh()),e}(),o=function(){let e=new $;for(let t of[-1,1])e.drum(a3,t*146,38,0,7,9,78,12),e.oval(o3,t*146,80,0,11,11,11);return e.box(s3,0,70,0,296,18,6),e.box(o3,0,70,3.5,112,10,2),e.mesh()}();e.add(a,o);let s=[-90,-30,30,90],c=J.map((t,n)=>{let r=function(e){let t=new f,n=new $;return n.oval(e,0,4,0,22,10,46),n.oval(a3,0,9,0,20,4,42),n.box(c3,0,10,4,32,3.5,10),t.add(n.mesh(.8)),{g:t,oars:[-1,1].map(e=>{let n=new $;n.drum(`#e8b266`,e*22,0,0,2.2,2.2,38,8,Math.PI/2),n.box(o3,e*40,0,0,14,3,7);let r=n.mesh(.6);return r.position.set(e*14,12,0),t.add(r),{s:e,oar:r}})}}(t),i=em(n,-.25);i.body.scale.setScalar(.68),i.body.position.set(0,11,4),i.body.rotation.y=Math.PI;let a=_p();return a.position.set(0,67,0),a.visible=!1,i.body.add(a),r.g.add(i.body),e.add(r.g),{...r,actor:i,crown:a}});return(i,l)=>{let u=Z.matches?0:l.time,d=l.racers[l.me].dist;n.value=u,r.value=d*2.4,a.position.z=d*2.4%180,o.position.z=70-(l.targetDist-d)*2.4,o.visible=o.position.z>-900&&o.position.z<300,l.racers.forEach((e,t)=>{let n=c[t],r=70-(e.dist-d)*2.4;n.g.position.set(s[t],Math.sin(u*4.5+t)*2,r),n.g.rotation.z=(e.rightAnim-e.leftAnim)*.14,n.oars[0].oar.rotation.y=-.35+Math.sin(e.leftAnim*Math.PI)*1.1,n.oars[1].oar.rotation.y=.35-Math.sin(e.rightAnim*Math.PI)*1.1,n.actor.pose(u,Math.min(1,e.speed/45),0,0,Math.max(e.leftAnim,e.rightAnim),0,0),n.crown.visible=t===l.leader,n.crown.visible&&(n.crown.rotation.y=u*2.5)}),Q(i,e,t)}}(),l3(e,t)}var d3=`#fff7df`,f3=`#152442`,p3=`#ffdc29`,m3=`#ee3228`,h3=920;function g3(e){let t=new $;return t.oval(e,0,0,0,22,11,18),t.oval(`#ff4d58`,0,-5,4,18,7,14),t.mesh(.7)}var _3;function e6(e,t){_3??=function(){let e=pf();e.background=ff([[0,`#1fa2ee`],[.52,`#7ce6ff`],[1,`#fff3cc`]]);let t=new U(Math.atan(338/h3)*360/Math.PI,390/676,20,2200);t.position.set(0,0,h3),t.lookAt(0,0,0),e.add(function(){let e=new $;e.box(`#f2dcab`,0,0,-140,560,740,20);for(let t=-160;t<=180;t+=44)e.box(`#e3c58a`,0,t,-129,540,4,2);for(let t=-5;t<=5;t++)e.box(t%2?`#2fa852`:d3,t*44,232,-108,44,38,44),e.oval(t%2?`#2fa852`:d3,t*44,212,-88,22,11,10);return e.box(`#8f4c24`,0,-242,-70,440,120,80),e.box(`#d68b42`,0,-182,-70,452,12,88),e.mesh()}());let n=Array.from({length:12},()=>{let t=new f,n=function(){let e=new $;return e.oval(`#22a648`,0,0,0,27,23,23),e.oval(`#13692c`,0,0,0,28,23.6,8),e.oval(`#13692c`,0,0,0,8,23.6,24),e.drum(`#6b4423`,0,24,0,2.5,3,7,8),e.mesh(.85)}(),r=function(){let e=new $;return e.oval(`#ffca28`,0,0,0,25,22,22),e.oval(`#ffe98a`,-7,7,15,8,6,4),e.mesh(.85)}(),i=function(){let e=new $;return e.oval(p3,0,0,0,24,24,24),e.drum(p3,0,24,0,10,6,10,8),e.oval(d3,-7,7,17,7,7,4),e.mesh(.9)}(),a=function(){let e=new $;e.oval(f3,0,0,0,22,22,22);for(let t=0;t<6;t++){let n=t*Math.PI*2/6;e.oval(m3,Math.cos(n)*21,Math.sin(n)*21,0,5.5,5.5,5.5)}return e.oval(p3,0,24,0,6,6,6),e.mesh(.8)}(),o=g3(`#229942`),s=g3(`#229942`);return t.add(n,r,i,a,o,s),t.visible=!1,e.add(t),{g:t,karpuz:n,kavun:r,altin:i,bomba:a,halfL:o,halfR:s}});return(r,i)=>{let a=Z.matches?0:i.time;n.forEach((e,t)=>{let n=i.fruits[t];if(e.g.visible=!!n,n){if(e.g.position.set(n.x-195,338-n.y,0),!n.sliced)e.g.rotation.set(a*2.1+n.id,a*2.6+n.id,n.rot),e.karpuz.visible=n.kind===`karpuz`,e.kavun.visible=n.kind===`kavun`,e.altin.visible=n.kind===`altin`,e.bomba.visible=n.kind===`bomba`,e.halfL.visible=e.halfR.visible=!1;else{e.g.rotation.set(0,0,0),e.karpuz.visible=e.kavun.visible=e.altin.visible=e.bomba.visible=!1,e.halfL.visible=e.halfR.visible=!0;let t=14+n.sliceAge*135;e.halfL.position.set(-t,-n.sliceAge*40,6),e.halfL.rotation.z=n.sliceAge*6,e.halfR.position.set(t,-n.sliceAge*40,6),e.halfR.rotation.z=-n.sliceAge*6}}}),Q(r,e,t)}}(),_3(e,t)}var t6=`#fff7df`,n6=`#152442`,r6=`#ffdc29`,i6=`#ee3228`,a6=new U(41,390/676,10,2200);a6.position.set(0,415,395),a6.lookAt(0,4,-8),a6.updateMatrixWorld();var o6=new d;function s6(e,t,n=24){let r=o6.set(e,n,t).project(a6);return{x:195*(1+r.x),y:338*(1-r.y)}}var c6;function l6(e,t){c6??=function(){let e=pf();e.background=ff([[0,`#1494eb`],[.52,`#5edcff`],[1,`#dff9ff`]]);let t={value:0},n=new I(new z(2200,2200),new K({uniforms:{uTime:t},vertexShader:`varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      uniform float uTime; varying vec2 p;
      void main(){
        float a=sin(p.x*.045+uTime*1.8)+cos(p.y*.08+uTime*1.3);
        vec3 c=mix(vec3(.04,.46,.82),vec3(.1,.82,.94),1.-smoothstep(-260.,260.,p.y));
        c+=.035*a+vec3(.24,.22,.16)*smoothstep(1.62,1.8,a);
        gl_FragColor=vec4(c,1.);
      }`}));n.rotation.x=-Math.PI/2,n.position.y=-24,e.add(n);let r=function(){let e=new f,t=new $;t.drum(n6,0,-10,0,148,154,18,36),t.drum(`#ffcf24`,0,-1,0,142,144,6,36);let n=[i6,`#28b8f0`,`#48d66b`,`#ff8c24`];for(let e=0;e<8;e++){let r=e*Math.PI*2/8;t.box(n[e%4],Math.cos(r)*66,2.5,Math.sin(r)*66,118,2,24,-r)}t.hoop(t6,0,4,0,140,4),t.drum(r6,0,18,0,14,18,32,16),t.oval(i6,0,38,0,12,12,12);for(let e of[-1,1])t.box(i6,e*72,10,0,96,12,10),t.box(t6,e*72,16.5,0,96,2.5,10);return e.add(t.mesh(.75)),e}();e.add(r);let i=Array.from({length:6},()=>{let t=function(){let e=new $;return e.drum(r6,0,0,0,12,12,4,16,Math.PI/2),e.oval(t6,0,0,2.4,5,5,1.5),e.mesh(.65)}();return t.visible=!1,e.add(t),t}),a=mf(),o=J.map((t,n)=>{let r=em(n,-.35);r.body.scale.setScalar(.84);let i=_p();i.position.set(0,67,0),i.visible=!1,r.body.add(i);let o=new I(new z(46,38),a);o.rotation.x=-Math.PI/2;let s=new I(new nr(17,22,26),new F({color:t}));return s.rotation.x=-Math.PI/2,e.add(r.body,o,s),{...r,crown:i,shade:o,ring:s}});return(n,a)=>{let s=Z.matches?0:a.time;t.value=s,r.rotation.y=a.wheelAngle,i.forEach((e,t)=>{let n=a.coins[t];e.visible=!!n&&n.active,e.visible&&n&&(e.position.set(n.x,18+Math.sin(s*5+t)*4,n.z),e.rotation.y=s*4+t)});for(let e of a.players){let t=o[e.id],n=e.out?-e.fall*85:4;t.body.position.set(e.x,n,e.z);let r=q(Math.hypot(e.vx,e.vz)/110,0,1);t.pose(s,r,q(e.vx/120,-1,1),0,q(e.dash/.18,0,1),e.out?.9:0,+!!e.out),t.crown.visible=e.id===a.leader&&!e.out,t.crown.visible&&(t.crown.rotation.y=s*2.5),t.shade.visible=t.ring.visible=!e.out,t.shade.position.set(e.x+2,4.6,e.z-2),t.ring.position.set(e.x,4.8,e.z),t.ring.material.color.set(e.id===a.me?r6:J[e.id])}Q(n,e,a6)}}(),c6(e,t)}var u6=`#ffcf18`,d6=`#d8e4f0`,f6=`#e69452`,p6=`#fff7e0`,m6=`#172848`,h6=`#f0392b`,g6;function _6(e,t,n,r){g6??=function(){let e=pf();e.background=ff([[0,`#167ad9`],[.48,`#4ec8ff`],[.82,`#ffd68c`],[1,`#fff3cf`]]);let t=new U(42,390/676,10,1800);t.position.set(0,124,575),t.lookAt(0,8,0);let n=new $;n.box(`#1daae0`,0,-40,-180,1400,14,700),n.drum(`#8f4c2a`,0,-14,0,210,225,28,36),n.drum(`#d98d48`,0,0,0,204,208,6,36),n.hoop(u6,0,3,0,202,3.5),n.box(h6,0,3.5,62,74,2,160),n.box(u6,-38,3.8,62,4,2,160),n.box(u6,38,3.8,62,4,2,160);for(let e of[-1,1])n.drum(p6,e*138,72,-88,10,12,144,14),n.oval(u6,e*138,148,-88,14,14,14);n.stroke(u6,5,[-138,144,-88],[-70,178,-88],[0,188,-88],[70,178,-88],[138,144,-88]),e.add(n.mesh());let r=[{x:-24,z:-6,h:56,col:u6},{x:40,z:6,h:40,col:d6},{x:-90,z:16,h:28,col:f6},{x:96,z:24,h:16,col:`#5c7596`}].map(t=>{let n=new $;n.box(m6,0,t.h/2,0,62,t.h,58),n.box(t.col,0,t.h/2,0,56,t.h-2,52),n.box(p6,0,t.h+2,0,64,5,60);let r=n.mesh();return r.position.set(t.x,3,t.z),e.add(r),{...t,mesh:r}}),i=mf(),a=J.map((t,n)=>{let r=em(n,-.1),a=_p();a.position.set(0,67,0),a.visible=!1,r.body.add(a);let o=new I(new z(52,44),i);return o.rotation.x=-Math.PI/2,e.add(r.body,o),{id:n,...r,crown:a,shade:o}}),o=function(){let e=new $;e.drum(m6,0,-24,0,18,22,10,20),e.drum(u6,0,-17,0,14,16,5,20),e.drum(u6,0,-6,0,5.5,9,18,16),e.hoop(`#ffe966`,0,-6,0,7.5,2.2),e.drum(u6,0,16,0,22,11,28,24),e.hoop(`#fff39e`,0,30,0,22,2.6);for(let t of[-1,1])e.stroke(u6,3.2,[t*18,26,0],[t*30,22,0],[t*28,10,0],[t*14,6,0]);return e.oval(`#fff9c4`,0,17,17.5,6.5,6.5,2.5),e.mesh(1.1)}();o.scale.setScalar(.84),o.position.set(0,162,-38),e.add(o);let s=Array.from({length:10},(t,n)=>{let r=new $;r.oval(n%2?u6:p6,0,0,0,5,5,3);let i=r.mesh(),a=new f;return a.add(i),e.add(a),a}),c=[u6,h6,`#38d9f5`,p6,`#52e066`],l=new ut(9,5,1.2),u=Array.from({length:20},(t,n)=>{let r=new I(l,new F({color:c[n%c.length]}));return e.add(r),{mesh:r,x:-165+n*53%330,z:-60+n*37%130,speed:32+n%4*12,phase:n*.17%1,spin:2.2+n%5*.8}});return(n,i,c,l)=>{let d=Z.matches?0:l;t.position.set(Math.sin(d*.55)*42,124+Math.sin(d*.9)*8,575),t.lookAt(0,8,0),o.rotation.y=d*1.4,o.position.y=162+Math.sin(d*2.8)*6,s.forEach((e,t)=>{let n=d*.7+t*Math.PI*2/s.length;e.position.set(Math.cos(n)*(125+t%3*28),75+t*23%95+Math.sin(d*3+t)*10,Math.sin(n)*90-20),e.rotation.y=d*4+t,e.scale.setScalar(.75+Math.sin(d*5+t)*.35)}),u.forEach((e,t)=>{let n=(e.phase+d*e.speed/220)%1;e.mesh.position.set(e.x+Math.sin(d*2.1+t)*18,215-n*210,e.z+Math.cos(d*1.7+t)*12),e.mesh.rotation.set(d*e.spin+t,d*e.spin*.7+t*.5,Math.sin(d*3+t)*.6)}),i.forEach((e,t)=>{let n=a[e],i=r[t],o=c.includes(e),s=o?Math.abs(Math.sin(d*5.2+t))*22:t<3?Math.abs(Math.sin(d*3.4+t))*6:0,l=i.h+5;n.body.position.set(i.x,l+s,i.z),n.body.scale.setScalar(o?1.06:.94),n.pose(d,o?.45:.15,Math.sin(d*2.2+e)*.18,0,0,t===3&&!o?.55:0,o?s/22:0),n.crown.visible=o,o&&(n.crown.rotation.y=d*2.4),n.shade.position.set(i.x,l+.5,i.z)}),Q(n,e,t)}}(),g6(e,t,n,r)}export{f1 as drawAlley,lm as drawArena,_h as drawBazaar,p4 as drawBridge,l6 as drawCarousel,hv as drawCourtyard,a1 as drawFleaMarket,av as drawGaga,g_ as drawGrill,o_ as drawHighway,t0 as drawHotStones,u2 as drawIceCream,i3 as drawKettle,e6 as drawManav,ly as drawMarbles,u0 as drawPhotoBooth,ry as drawPier,t2 as drawPipes,_6 as drawPodium,_m as drawRoofs,u3 as drawRowing,oh as drawStadium,cg as drawTeaBus,o4 as drawTrampoline,m2 as drawTug,um as impact,r as init,u1 as projectAlley,s6 as projectCarousel,dv as projectCourtyard,rv as projectGaga,i_ as projectHighway,_1 as projectHotStones,n3 as projectKettle,sy as projectMarble,c0 as projectPhoto,i4 as projectTramp};