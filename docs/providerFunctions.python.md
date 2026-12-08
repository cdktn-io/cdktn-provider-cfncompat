# `providerFunctions` Submodule <a name="`providerFunctions` Submodule" id="@cdktn/provider-cfncompat.providerFunctions"></a>



## Classes <a name="Classes" id="Classes"></a>

### CfncompatProviderFunctions <a name="CfncompatProviderFunctions" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions"></a>

Provider-defined functions of the cfncompat provider.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.Initializer"></a>

```python
from cdktn_provider_cfncompat import provider_functions

providerFunctions.CfncompatProviderFunctions(
  provider_local_name: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.Initializer.parameter.providerLocalName">provider_local_name</a></code> | <code>str</code> | The local name of the provider in required_providers; |

---

##### `provider_local_name`<sup>Required</sup> <a name="provider_local_name" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.Initializer.parameter.providerLocalName"></a>

- *Type:* str

The local name of the provider in required_providers;

defaults to the registry short name. Override when the provider is declared under a different local name — aliases do not change the namespace, local names do.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.base64">base64</a></code> | Returns the Base64 representation of the input string, matching the semantics of CloudFormation's [`Fn::Base64`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-base64.html) intrinsic function. This is typically used to pass encoded data (e.g. EC2 `UserData`) through Terraform configuration that mirrors a CloudFormation template. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.cidr">cidr</a></code> | Returns an array of `count` CIDR address blocks, split from `ip_block`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionAnd">condition_and</a></code> | Returns `true` if all the specified `conditions` evaluate to `true`, or returns `false` if any one of the conditions evaluates to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionContains">condition_contains</a></code> | Returns `true` if `value` matches at least one member of `list_of_strings`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberEquals">condition_each_member_equals</a></code> | Returns `true` if every member of `list_of_strings` equals `value`, mirroring CloudFormation's rule-specific [`Fn::EachMemberEquals`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-rules.html#fn-eachmemberequals) intrinsic function. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberIn">condition_each_member_in</a></code> | Returns `true` if each member in `strings_to_check` is present in `strings_to_match`, and `false` otherwise. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEquals">condition_equals</a></code> | Compares if two values are equal. Returns `true` if the two values are equal, or `false` if they aren't. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionIf">condition_if</a></code> | Returns `value_if_true` if `condition` evaluates to `true`, or `value_if_false` if `condition` evaluates to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionNot">condition_not</a></code> | Returns `true` for a `condition` that evaluates to `false`, or `false` for a `condition` that evaluates to `true`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionOr">condition_or</a></code> | Returns `true` if any one of the specified `conditions` evaluates to `true`, or returns `false` if all the conditions evaluate to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.findInMap">find_in_map</a></code> | Returns the value corresponding to `top_level_key` and `second_level_key` in the two-level `mapping`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.isDynamicReference">is_dynamic_reference</a></code> | Returns `true` when the argument is **exactly one** well-formed [`{{resolve:...}}`](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html) CloudFormation dynamic reference, and `false` otherwise -- including for a string that merely contains one, or contains several. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.join">join</a></code> | Appends a set of values into a single value, separated by the specified `delimiter`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.lengthOf">length_of</a></code> | Returns the number of elements within an array. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.parseDynamicReference">parse_dynamic_reference</a></code> | Parses a single [`{{resolve:...}}`](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html) CloudFormation dynamic reference into its parts, so they can be wired into the matching `cfncompat_ssm_parameter_value`, `cfncompat_ssm_secure_parameter_value` or `cfncompat_secretsmanager_secret_value` data source. It is purely syntactic and resolves nothing. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.select">select</a></code> | Returns a single object from a list of objects by `index`. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.split">split</a></code> | Splits `source` into a list of strings at each occurrence of `delimiter`, mirroring CloudFormation's [`Fn::Split`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-split.html) intrinsic function. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.sub">sub</a></code> | Implements the [`Fn::Sub`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-sub.html) intrinsic function. |
| <code><a href="#@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.toJsonString">to_json_string</a></code> | Implements CloudFormation's [`Fn::ToJsonString`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-ToJsonString.html) intrinsic function (`AWS::LanguageExtensions`) / AWS CDK's `Fn.toJsonString()`. |

---

##### `base64` <a name="base64" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.base64"></a>

```python
def base64(
  content: str
) -> str
```

Returns the Base64 representation of the input string, matching the semantics of CloudFormation's [`Fn::Base64`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-base64.html) intrinsic function. This is typically used to pass encoded data (e.g. EC2 `UserData`) through Terraform configuration that mirrors a CloudFormation template.

###### `content`<sup>Required</sup> <a name="content" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.base64.parameter.content"></a>

- *Type:* str

The string value to convert to Base64 (CloudFormation's `valueToEncode` parameter).

---

##### `cidr` <a name="cidr" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.cidr"></a>

```python
def cidr(
  ip_block: str,
  count: typing.Union[int, float],
  cidr_bits: typing.Union[int, float]
) -> typing.List[str]
```

Returns an array of `count` CIDR address blocks, split from `ip_block`.

Matches the semantics of CloudFormation's [`Fn::Cidr`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-cidr.html) intrinsic function.

`cidr_bits` is the number of subnet bits for the generated CIDRs: the resulting prefix length is `32 - cidr_bits` for an IPv4 `ip_block`, or `128 - cidr_bits` for an IPv6 `ip_block`. For example, `cidr_bits = 8` against an IPv4 block produces `/24` subnets. `count` must be between 1 and 256. Subnets are allocated consecutively starting from the beginning of `ip_block`, and `ip_block` must be large enough to contain `count` subnets of the requested size. Both IPv4 and IPv6 blocks are supported.

###### `ip_block`<sup>Required</sup> <a name="ip_block" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.cidr.parameter.ipBlock"></a>

- *Type:* str

The user-specified CIDR address block (IPv4 or IPv6) to be split into smaller CIDR blocks.

---

###### `count`<sup>Required</sup> <a name="count" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.cidr.parameter.count"></a>

- *Type:* typing.Union[int, float]

The number of CIDRs to generate.

Valid range is between 1 and 256.

---

###### `cidr_bits`<sup>Required</sup> <a name="cidr_bits" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.cidr.parameter.cidrBits"></a>

- *Type:* typing.Union[int, float]

The number of subnet bits for the CIDR.

The resulting prefix length is `32 - cidr_bits` (IPv4) or `128 - cidr_bits` (IPv6).

---

##### `condition_and` <a name="condition_and" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionAnd"></a>

```python
def condition_and(
  conditions: typing.List[bool | IResolvable]
) -> IResolvable
```

Returns `true` if all the specified `conditions` evaluate to `true`, or returns `false` if any one of the conditions evaluates to `false`.

Acts as an AND operator.

Matches the semantics of CloudFormation's [`Fn::And`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-conditions.html#intrinsic-function-reference-conditions-and) intrinsic function (CDK binding: `Fn.conditionAnd`).

CloudFormation's `Fn::And` takes a list of condition expressions (references to named `Conditions`, or nested condition functions) that CloudFormation evaluates lazily. This provider function instead takes already-evaluated boolean values as its `conditions` — the synthesis backend is responsible for evaluating any nested condition expressions to booleans before calling this function.

The minimum number of `conditions` you can include is 2, and the maximum is 10.

###### `conditions`<sup>Required</sup> <a name="conditions" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionAnd.parameter.conditions"></a>

- *Type:* typing.List[bool | cdktn.IResolvable]

A condition that evaluates to `true` or `false`.

Minimum 2, maximum 10.

---

##### `condition_contains` <a name="condition_contains" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionContains"></a>

```python
def condition_contains(
  list_of_strings: typing.List[str],
  value: str
) -> IResolvable
```

Returns `true` if `value` matches at least one member of `list_of_strings`.

Matches the semantics of CloudFormation's [`Fn::Contains`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-rules.html#fn-contains) function. CloudFormation classifies `Fn::Contains` as a [rule-specific intrinsic function](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/rules-section-structure.html#template-constraint-rules-syntax): in a template it is only valid within the `RuleCondition` or `Assert` fields of the template's `Rules` section, not as a general-purpose intrinsic used in `Resources` or `Outputs`. As a `provider::cfncompat::*` function it has no such placement restriction and can be called anywhere a boolean value is needed.

`list_of_strings` must not be null and must not contain null entries.

###### `list_of_strings`<sup>Required</sup> <a name="list_of_strings" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionContains.parameter.listOfStrings"></a>

- *Type:* typing.List[str]

The list of strings to search.

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionContains.parameter.value"></a>

- *Type:* str

The string to compare against the list of strings.

---

##### `condition_each_member_equals` <a name="condition_each_member_equals" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberEquals"></a>

```python
def condition_each_member_equals(
  list_of_strings: typing.List[str],
  value: str
) -> IResolvable
```

Returns `true` if every member of `list_of_strings` equals `value`, mirroring CloudFormation's rule-specific [`Fn::EachMemberEquals`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-rules.html#fn-eachmemberequals) intrinsic function.

AWS's documentation does not specify the behavior when `list_of_strings` is empty. This provider chooses vacuous truth: an empty list returns `true`, since "every member equals value" is trivially satisfied when there are no members.

In CloudFormation, `Fn::EachMemberEquals` is a Rules-section-only function typically used with `Fn::ValueOfAll` to validate that a tag or attribute is consistent across every AWS-specific parameter of a given type; this provider-function form operates directly on an already-resolved list of strings rather than on template Rules-section constructs like `Fn::ValueOfAll`.

###### `list_of_strings`<sup>Required</sup> <a name="list_of_strings" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberEquals.parameter.listOfStrings"></a>

- *Type:* typing.List[str]

The list of strings to compare against `value`.

Every member must equal `value` for the function to return `true`. An empty list returns `true`.

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberEquals.parameter.value"></a>

- *Type:* str

The string value that every member of `list_of_strings` is compared against.

---

##### `condition_each_member_in` <a name="condition_each_member_in" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberIn"></a>

```python
def condition_each_member_in(
  strings_to_check: typing.List[str],
  strings_to_match: typing.List[str]
) -> IResolvable
```

Returns `true` if each member in `strings_to_check` is present in `strings_to_match`, and `false` otherwise.

Matches the semantics of CloudFormation's [`Fn::EachMemberIn`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-rules.html#fn-eachmemberin) rule-specific intrinsic function.

**Empty `strings_to_check`:** the AWS documentation does not specify a result for an empty `strings_to_check` list. This implementation returns `true` (vacuous truth: there are no members of `strings_to_check` that fail to appear in `strings_to_match`), matching how universally-quantified checks over an empty set are conventionally defined.

**Deviation from CloudFormation:** in a CloudFormation template, `Fn::EachMemberIn` is normally used together with `Fn::ValueOfAll` and `Fn::RefAll` to compare attribute values across every parameter of a given AWS-specific parameter type. Those two functions depend on template-wide `Parameters` declarations and stack-account/Region context that this provider-defined function form has no access to; callers must resolve `strings_to_check` and `strings_to_match` to concrete lists of strings themselves before calling this function.

###### `strings_to_check`<sup>Required</sup> <a name="strings_to_check" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberIn.parameter.stringsToCheck"></a>

- *Type:* typing.List[str]

A list of strings.

Every member of this list is checked for membership in `strings_to_match`.

---

###### `strings_to_match`<sup>Required</sup> <a name="strings_to_match" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEachMemberIn.parameter.stringsToMatch"></a>

- *Type:* typing.List[str]

A list of strings that each member of `strings_to_check` is compared against.

---

##### `condition_equals` <a name="condition_equals" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEquals"></a>

```python
def condition_equals(
  value1: typing.Any,
  value2: typing.Any
) -> IResolvable
```

Compares if two values are equal. Returns `true` if the two values are equal, or `false` if they aren't.

Matches the semantics of CloudFormation's [`Fn::Equals`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-conditions.html#intrinsic-function-reference-conditions-equals) intrinsic function.

**Coercion rule:** CloudFormation template values are fundamentally strings, so `value_1` and `value_2` are compared by their canonical string representation rather than by native type: a string compares as-is, a number compares by its canonical decimal representation (so `1`, `1.0`, and `"1"` are all equal, and `-0` is equal to `0`), and a boolean compares as the literal `true` or `false`. `value_1` and `value_2` must each be a string, number, or boolean, and must not be null; non-primitive arguments (list, set, map/object, or tuple) and null arguments produce an error.

###### `value1`<sup>Required</sup> <a name="value1" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEquals.parameter.value1"></a>

- *Type:* typing.Any

The first value to compare.

Must be a string, number, or boolean.

---

###### `value2`<sup>Required</sup> <a name="value2" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionEquals.parameter.value2"></a>

- *Type:* typing.Any

The second value to compare.

Must be a string, number, or boolean.

---

##### `condition_if` <a name="condition_if" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionIf"></a>

```python
def condition_if(
  condition: bool | IResolvable,
  value_if_true: typing.Any = None,
  value_if_false: typing.Any = None
) -> IResolvable
```

Returns `value_if_true` if `condition` evaluates to `true`, or `value_if_false` if `condition` evaluates to `false`.

Matches the semantics of CloudFormation's [`Fn::If`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-conditions.html#intrinsic-function-reference-conditions-if) intrinsic function.

**Deviation from `Fn::If`:** in a CloudFormation template, `Fn::If`'s first argument is the *name* of a condition declared in the template's `Conditions` section (for example `!If [CreateNewSecurityGroup, ..., ...]`), and CloudFormation resolves that name to a boolean by evaluating the referenced condition at stack create/update time. This provider function has no template `Conditions` section to resolve names against, so `condition` here is the already-evaluated **boolean value** of that condition — the CDK Terrain synthesis backend is responsible for evaluating the named condition (typically itself built from `provider::cfncompat::condition_*` function calls) and passing the resulting boolean through.

`value_if_true` and `value_if_false` accept any type and are not required to share a type with each other, since only one of them is ever returned; the return type is dynamic to accommodate this. Only the selected branch is validated (e.g. for unknown-ness) — the branch that is not selected is ignored entirely, matching CloudFormation's lazy evaluation of `Fn::If` branches.

###### `condition`<sup>Required</sup> <a name="condition" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionIf.parameter.condition"></a>

- *Type:* bool | cdktn.IResolvable

The already-evaluated boolean value of the named condition `Fn::If` would reference in a template's `Conditions` section.

---

###### `value_if_true`<sup>Optional</sup> <a name="value_if_true" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionIf.parameter.valueIfTrue"></a>

- *Type:* typing.Any

The value to return if `condition` is `true`.

Omit or pass cdktn.Token.nullValue() to render the Terraform null keyword.

---

###### `value_if_false`<sup>Optional</sup> <a name="value_if_false" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionIf.parameter.valueIfFalse"></a>

- *Type:* typing.Any

The value to return if `condition` is `false`.

Omit or pass cdktn.Token.nullValue() to render the Terraform null keyword.

---

##### `condition_not` <a name="condition_not" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionNot"></a>

```python
def condition_not(
  condition: bool | IResolvable
) -> IResolvable
```

Returns `true` for a `condition` that evaluates to `false`, or `false` for a `condition` that evaluates to `true`.

`Fn::Not` acts as a NOT operator.

Matches the semantics of CloudFormation's [`Fn::Not`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-conditions.html#intrinsic-function-reference-conditions-not) intrinsic function.

**Deviation from CloudFormation:** `Fn::Not` takes a single-element list containing the condition (`"Fn::Not": [{{condition}}]`). As a provider-defined function, which does not support single-element list arguments distinct from scalars, `condition_not` instead takes the condition directly as a single boolean argument.

###### `condition`<sup>Required</sup> <a name="condition" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionNot.parameter.condition"></a>

- *Type:* bool | cdktn.IResolvable

A condition that evaluates to `true` or `false`.

---

##### `condition_or` <a name="condition_or" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionOr"></a>

```python
def condition_or(
  conditions: typing.List[bool | IResolvable]
) -> IResolvable
```

Returns `true` if any one of the specified `conditions` evaluates to `true`, or returns `false` if all the conditions evaluate to `false`.

Acts as an OR operator.

Matches the semantics of CloudFormation's [`Fn::Or`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-conditions.html#intrinsic-function-reference-conditions-or) intrinsic function (CDK binding: `Fn.conditionOr`).

CloudFormation's `Fn::Or` takes a list of condition expressions (references to named `Conditions`, or nested condition functions) that CloudFormation evaluates lazily. This provider function instead takes already-evaluated boolean values as its `conditions` - the synthesis backend is responsible for evaluating any nested condition expressions to booleans before calling this function.

The minimum number of `conditions` you can include is 2, and the maximum is 10.

###### `conditions`<sup>Required</sup> <a name="conditions" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.conditionOr.parameter.conditions"></a>

- *Type:* typing.List[bool | cdktn.IResolvable]

A condition that evaluates to `true` or `false`.

Minimum 2, maximum 10.

---

##### `find_in_map` <a name="find_in_map" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.findInMap"></a>

```python
def find_in_map(
  mapping: typing.Any,
  top_level_key: str,
  second_level_key: str,
  default_value: typing.List[typing.Any]
) -> IResolvable
```

Returns the value corresponding to `top_level_key` and `second_level_key` in the two-level `mapping`.

Matches the semantics of CloudFormation's [`Fn::FindInMap`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-findinmap.html) intrinsic function.

**Deviation from template-form CloudFormation:** in a CloudFormation template, `Fn::FindInMap`'s first argument is the *logical name* of a mapping declared in the template's `Mappings` section. This provider function has no `Mappings` section to resolve a name against, so it takes the mapping *itself* as the first argument: `mapping` is a two-level object/map (`top_level_key` -> `second_level_key` -> leaf value), where each leaf value is either a string or a list of strings, matching the value shapes CloudFormation allows in a `Mappings` entry.

If `top_level_key` or `second_level_key` is not present in `mapping`, this function raises an error naming the missing key and the level (top-level or second-level) it was expected at - unless a `default_value` argument is supplied, in which case that default is returned instead. This mirrors the optional `DefaultValue` parameter of CloudFormation's `Fn::FindInMap` (a standard parameter that no longer requires the `AWS::LanguageExtensions` transform). `default_value` is variadic and accepts zero or one arguments; supplying more than one is an error.

###### `mapping`<sup>Required</sup> <a name="mapping" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.findInMap.parameter.mapping"></a>

- *Type:* typing.Any

The two-level mapping to search: `top_level_key` -> `second_level_key` -> value, where each value is a string or a list of strings.

Accepts either an object or a map as the underlying dynamic type, at both levels.

---

###### `top_level_key`<sup>Required</sup> <a name="top_level_key" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.findInMap.parameter.topLevelKey"></a>

- *Type:* str

The top-level key name to look up in `mapping`.

---

###### `second_level_key`<sup>Required</sup> <a name="second_level_key" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.findInMap.parameter.secondLevelKey"></a>

- *Type:* str

The second-level key name to look up in the entry selected by `top_level_key`.

---

###### `default_value`<sup>Required</sup> <a name="default_value" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.findInMap.parameter.defaultValue"></a>

- *Type:* typing.List[typing.Any]

Optional fallback value returned if `top_level_key` or `second_level_key` is not found in `mapping` (CloudFormation's standard `Fn::FindInMap` `DefaultValue` parameter).

Zero or one arguments are accepted; supplying more than one is an error. If omitted and a key is not found, this function raises an error instead.

---

##### `is_dynamic_reference` <a name="is_dynamic_reference" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.isDynamicReference"></a>

```python
def is_dynamic_reference(
  reference: str
) -> IResolvable
```

Returns `true` when the argument is **exactly one** well-formed [`{{resolve:...}}`](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html) CloudFormation dynamic reference, and `false` otherwise -- including for a string that merely contains one, or contains several.

It accepts exactly what `provider::cfncompat::parse_dynamic_reference` accepts, but never fails, so a configuration that receives a plan-time string which *may or may not* be a dynamic reference can branch on it before parsing:

```terraform
locals {
  is_ref = provider::cfncompat::is_dynamic_reference(var.image)
  parsed = local.is_ref ? provider::cfncompat::parse_dynamic_reference(var.image) : null
}
```

###### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.isDynamicReference.parameter.reference"></a>

- *Type:* str

The string to test.

---

##### `join` <a name="join" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.join"></a>

```python
def join(
  delimiter: str,
  values: typing.List[str]
) -> str
```

Appends a set of values into a single value, separated by the specified `delimiter`.

If `delimiter` is the empty string, the values are concatenated with no delimiter.

Matches the semantics of CloudFormation's [`Fn::Join`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-join.html) intrinsic function.

The delimiter occurs between fragments only; it never terminates the final value. An empty `values` list returns the empty string. Every element of `values` must be a known, non-null string (CloudFormation's `Fn::Join` list of values must not contain null entries).

###### `delimiter`<sup>Required</sup> <a name="delimiter" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.join.parameter.delimiter"></a>

- *Type:* str

The value to occur between fragments.

Occurs between fragments only; does not terminate the final value.

---

###### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.join.parameter.values"></a>

- *Type:* typing.List[str]

The list of string values to combine.

---

##### `length_of` <a name="length_of" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.lengthOf"></a>

```python
def length_of(
  value: typing.Any
) -> typing.Union[int, float]
```

Returns the number of elements within an array.

Matches the semantics of CloudFormation's [`Fn::Length`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-length.html) intrinsic function, which **requires the `AWS::LanguageExtensions` transform** to be enabled on the CloudFormation template in order to be used. AWS CDK exposes this intrinsic as `Fn.len`; the generated CDKTN TypeScript binding for this provider function is `lengthOf` (`length` collides with the built-in array/string property name in TypeScript/JavaScript).

`value` accepts a list, tuple, or set (CloudFormation's `Fn::Length` operates on the array produced by a `Ref`, a nested intrinsic function such as `Fn::Split`, or a literal array). Any other underlying type — a string, number, boolean, or map/object — is an error; the AWS documentation only documents array inputs for this function, so this provider does not attempt to guess a length for non-array values (e.g. treating a string's character count as its "length").

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.lengthOf.parameter.value"></a>

- *Type:* typing.Any

The list, tuple, or set to count the elements of.

---

##### `parse_dynamic_reference` <a name="parse_dynamic_reference" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.parseDynamicReference"></a>

```python
def parse_dynamic_reference(
  reference: str
) -> IResolvable
```

Parses a single [`{{resolve:...}}`](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html) CloudFormation dynamic reference into its parts, so they can be wired into the matching `cfncompat_ssm_parameter_value`, `cfncompat_ssm_secure_parameter_value` or `cfncompat_secretsmanager_secret_value` data source. It is purely syntactic and resolves nothing.

**This function is for references whose text is not known at synthesis time.** A synthesis backend translating aws-cdk-lib constructs sees dynamic references as structured tokens (`SecretValue.ssmSecure(name, version)`, `valueForStringParameter(scope, name)`), already split into service and key parts, and wires those parts straight onto data source arguments -- no function involved. The function earns its place only where the string's shape cannot be known in TypeScript: a whole-string token whose value arrives at plan or apply time (a deploy-time variable, another resource's attribute, a `CfnParameter` supplied at deploy time), or an escape hatch such as `CfnResource.addPropertyOverride` or a `cfn-include` template where the reference is assembled from tokens. There, only Go logic operating on the actual plan-time value can pull it apart. A literal, hardcoded reference should never go through this function.

The returned object always has the same seven attributes; the ones the reference's service has no notion of, and the segments it omits, are `null`:

| Attribute | `ssm` / `ssm-secure` | `secretsmanager` |
|---|---|---|
| `service` | `"ssm"` / `"ssm-secure"` | `"secretsmanager"` |
| `name` | the parameter name | the secret id (a name, or a full ARN) |
| `version` | the numeric version segment, as a string | `null` |
| `secret_string` | `null` | `"SecretString"`, or `null` when the segment is omitted or empty |
| `json_key` | `null` | the `json-key` segment |
| `version_stage` | `null` | the `version-stage` segment |
| `version_id` | `null` | the `version-id` segment |

The argument must be **exactly one** whole reference. A string with text around the reference, or with more than one reference in it, is an error: splitting such a string and rebuilding it with interpolation is the synthesis backend's job, one data source per distinct reference.

A `secret-id` that is a full ARN is handled: its seven colon-separated parts are consumed as the id, and only what follows is read as positional segments.

```terraform
# The reference text is only known at plan time.
locals {
  ref = provider::cfncompat::parse_dynamic_reference(var.image_reference)
}

data "cfncompat_ssm_parameter_value" "ami" {
  name    = local.ref.name
  version = local.ref.version == null ? null : tonumber(local.ref.version)
}
```

###### `reference`<sup>Required</sup> <a name="reference" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.parseDynamicReference.parameter.reference"></a>

- *Type:* str

A single CloudFormation dynamic reference, e.g. `{{resolve:ssm:/my/param:3}}`. The whole string must be the reference.

---

##### `select` <a name="select" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.select"></a>

```python
def select(
  index: typing.Union[int, float],
  objects: typing.Any
) -> IResolvable
```

Returns a single object from a list of objects by `index`.

Matches the semantics of CloudFormation's [`Fn::Select`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-select.html) intrinsic function.

`index` must be a value from zero to N-1, where N represents the number of elements in `objects`. `objects` must not be null, nor can it have null entries; CloudFormation documents both conditions as resulting in a stack error, so this function returns an error rather than a partial/best-effort result.

`objects` accepts either a list or a tuple, so it can represent both CloudFormation's homogeneous lists (e.g. a resolved `CommaDelimitedList` parameter) and heterogeneous tuples produced by other `provider::cfncompat::*` functions. The return type is dynamic because tuple elements may be of any type.

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.select.parameter.index"></a>

- *Type:* typing.Union[int, float]

The index of the object to retrieve, from zero to N-1 where N is the number of elements in `objects`.

---

###### `objects`<sup>Required</sup> <a name="objects" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.select.parameter.objects"></a>

- *Type:* typing.Any

The list (or tuple) of objects to select from.

Must not be null, nor can it have null entries.

---

##### `split` <a name="split" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.split"></a>

```python
def split(
  delimiter: str,
  source: str
) -> typing.List[str]
```

Splits `source` into a list of strings at each occurrence of `delimiter`, mirroring CloudFormation's [`Fn::Split`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-split.html) intrinsic function.

Consecutive occurrences of the delimiter (or a delimiter at the start/end of `source`) produce empty string entries in the result, e.g. `split("|", "a||c|")` returns `["a", "", "c", ""]`.

`delimiter` must be a non-empty string; CloudFormation does not document behavior for an empty delimiter, so this provider treats it as an error rather than guessing at undocumented Go-specific splitting behavior.

###### `delimiter`<sup>Required</sup> <a name="delimiter" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.split.parameter.delimiter"></a>

- *Type:* str

The string value that determines where the source string is divided.

Must not be empty.

---

###### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.split.parameter.source"></a>

- *Type:* str

The string value to split.

---

##### `sub` <a name="sub" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.sub"></a>

```python
def sub(
  template: str,
  variables: typing.Mapping[str]
) -> str
```

Implements the [`Fn::Sub`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-sub.html) intrinsic function.

Every `${VarName}` occurrence in `template` is replaced with `variables["VarName"]`. Write `${!VarName}` to produce the literal text `${VarName}` without performing a lookup (the `!` is stripped and the rest of the substitution is left untouched). Substituted values are **not** re-scanned for further `${...}` substitution (no recursion).

**Deviation from CloudFormation**: in a CloudFormation template, `${Name}` may also refer to a template parameter name, a resource logical ID, or a resource attribute (`${MyInstance.PublicIp}`), which CloudFormation resolves the same way as `Ref`/`Fn::GetAtt`. This provider function has no access to a template's parameters/resources, so it only supports the explicit key-value `variables` map form of `Fn::Sub`. Any such name must be resolved by the calling synthesis backend (e.g. CDK Terrain) into an explicit entry of `variables` before calling this function — `${Name}` with no matching entry in `variables` is an error.

###### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.sub.parameter.template"></a>

- *Type:* str

The string containing `${VarName}` placeholders to substitute.

---

###### `variables`<sup>Required</sup> <a name="variables" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.sub.parameter.variables"></a>

- *Type:* typing.Mapping[str]

A map of variable name to variable value used to resolve `${VarName}` placeholders in `template`.

---

##### `to_json_string` <a name="to_json_string" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.toJsonString"></a>

```python
def to_json_string(
  value: typing.Any
) -> str
```

Implements CloudFormation's [`Fn::ToJsonString`](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-ToJsonString.html) intrinsic function (`AWS::LanguageExtensions`) / AWS CDK's `Fn.toJsonString()`.

**Deviation from CFN template syntax:** in a CloudFormation template, `Fn::ToJsonString` requires the `AWS::LanguageExtensions` transform to be declared, and its documented syntax only shows an `Object` or `Array` as the top-level argument. As a provider-defined function this is a pure serializer with no transform to declare, so `value` may be any dynamic value — object/map, list/tuple, or primitive (string/number/bool), including `null`, arbitrarily nested — matching AWS CDK's `Fn.toJsonString(value: any)`, which likewise accepts any value. When CDK synthesizes a CloudFormation template that calls `Fn.toJsonString()`, CDK automatically adds the `AWS::LanguageExtensions` transform to the template on your behalf; this function is the synth-time equivalent used before that template exists.

`value` is serialized to compact JSON (no extraneous whitespace). Object/map keys are sorted lexicographically byte-wise so output is deterministic regardless of input key order (CloudFormation does not document a specific key order for `Fn::ToJsonString`, and Go maps are unordered, so this function imposes and documents sorted-key output). Numbers are rendered as canonical decimal literals (shortest round-tripping representation, no trailing zeros, no scientific notation) for typical values; extremely large or small magnitudes may still require many digits since JSON has no exponent-free size limit guarantee.

Matches the official example: `{"key1": "value1", "key2": <resolved-value>}` serializes to `"{\"key1\":\"value1\",\"key2\":\"resolved-value\"}"`.

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.providerFunctions.CfncompatProviderFunctions.toJsonString.parameter.value"></a>

- *Type:* typing.Any

The value (object/map, list/tuple, or primitive, arbitrarily nested) to convert to a JSON string.

---





